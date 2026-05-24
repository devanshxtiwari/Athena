import { createGroq } from "@ai-sdk/groq";
import { streamText, generateText } from "ai";
import { supabase as supabaseAdmin } from "@/lib/supabase";
import { PERSONAS } from "@/lib/personas";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

const groq = createGroq({
    apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
    try {
        const url = new URL(req.url);
        const urlChatId = url.searchParams.get('chatId');
        const urlPersonaId = url.searchParams.get('personaId');

        const body = await req.json();
        const { messages: rawMessages } = body;
        
        // AI SDK v3 sends chat ID as body.id (not body.chatId)
        const chatId = urlChatId || body.id || body.chatId;
        const personaId = urlPersonaId || req.headers.get('x-persona-id') || body.personaId;
        
        console.log("CHAT SAVE DEBUG - chatId:", chatId, "urlChatId:", urlChatId, "body.id:", body.id);

        // Check authentication
        const session = await auth();
        const user = session?.user;

        console.log("AUTH SESSION DEBUG:", JSON.stringify(session, null, 2));
        console.log("USER ID:", user?.id);

        if (!user || !user.id) {
            console.error("UNAUTHORIZED: No valid session or user ID found.");
            return new Response(JSON.stringify({ error: "Unauthorized. Please sign out and sign in again." }), {
                status: 401,
                headers: { "Content-Type": "application/json" },
            });
        }

        // Convert messages to CoreMessage format (content string) to avoid schema errors
        const messages = rawMessages.map((m: any) => ({
            role: m.role,
            content: m.content || m.parts?.map((p: any) => p.text).join('') || "",
        }));

        const lastMessage = messages[messages.length - 1];
        const persona = PERSONAS.find((p) => p.id === personaId) || PERSONAS[0];

        // Save user message to database
        if (user && user.id && chatId) {
            try {
                const chat = await prisma.chat.findUnique({ where: { id: chatId } });
                if (!chat) {
                    const title = lastMessage.content.slice(0, 50) + (lastMessage.content.length > 50 ? '...' : '');
                    await prisma.chat.create({
                        data: { id: chatId, userId: user.id, title: title || 'New Chat' }
                    });
                    console.log("✅ Chat created in DB:", chatId);
                }
                await prisma.message.create({
                    data: { chatId, role: 'user', content: lastMessage.content }
                });
                console.log("✅ User message saved for chat:", chatId);
            } catch (dbError) {
                console.error("❌ DB SAVE FAILED:", dbError);
            }
        } else {
            console.warn("⚠️ Skipping DB save - user:", !!user?.id, "chatId:", chatId);
        }

        let context = "";

        // 0. Intent Classification for Vault Separation
        let filterVault: string | null = null;
        try {
            const intentPrompt = `Analyze the final message in this conversation and decide which knowledge vault to search: 'books', 'notes', 'question_bank', or 'all'.
            
Consider:
- Requests for textbooks, specific books, reading material -> 'books'
- Requests for class notes, personal notes, study materials, handwritten stuff -> 'notes'
- Requests for previous year questions, practice questions, tests, exams -> 'question_bank'
- General requests, summaries, cross-topic questions, or anything ambiguous -> 'all'

Respond with ONLY ONE of the following precise words:
books
notes
question_bank
all

No other text, preamble, or formatting.`;

            const intentResult = await generateText({
                model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
                messages: [
                    { role: "system", content: intentPrompt },
                    { role: "user", content: lastMessage.content },
                ],
            });
            const predictedIntent = intentResult.text.trim().toLowerCase();
            console.log("Predicted Vault Intent:", predictedIntent);

            if (['books', 'notes', 'question_bank'].includes(predictedIntent)) {
                filterVault = predictedIntent;
            }
        } catch (err) {
            console.warn("Vault intent classification failed, defaulting to 'all'", err);
        }

        // RAG: Retrieve relevant context using vector similarity search
        try {
            const { HfInference } = await import("@huggingface/inference");
            const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

            // 1. Generate embedding for the user's question
            const embeddingResponse = await hf.featureExtraction({
                model: "BAAI/bge-small-en-v1.5",
                inputs: lastMessage.content,
            });

            // Convert to array
            const embedding = Array.isArray(embeddingResponse)
                ? embeddingResponse
                : Array.from(embeddingResponse as any);

            // 2. Query Supabase for similar documents using vector search
            const { data: matches, error } = await supabaseAdmin.rpc("match_documents", {
                query_embedding: embedding,
                match_threshold: 0.15, // Very low threshold for maximum recall
                match_count: 15, // More chunks to ensure complete coverage
                filter_vault: filterVault,
            });

            if (error) {
                console.warn("RAG query error:", error);
            } else if (matches && matches.length > 0) {
                // Format context with similarity scores and sources
                context = matches
                    .map((match: any, idx: number) => {
                        const similarity = (match.similarity * 100).toFixed(1);
                        const source = match.metadata?.filename || 'Unknown';
                        return `[Source: ${source}, Relevance: ${similarity}%]\n${match.content}`;
                    })
                    .join("\n\n---\n\n");
                console.log(`Retrieved ${matches.length} relevant document chunks (vector similarity)`);
                console.log(`Similarity scores: ${matches.map((m: any) => (m.similarity * 100).toFixed(1) + '%').join(', ')}`);
            }
        } catch (err) {
            console.warn("RAG Context retrieval failed:", err);
        }

        // 3. Construct System Prompt
        const systemPrompt = `
        ${persona.systemPrompt}
        
        ${context ? `
=== RELEVANT INFORMATION FROM UPLOADED DOCUMENTS ===
${context}
=== END OF DOCUMENT CONTEXT ===

IMPORTANT INSTRUCTIONS:
1. Use the document context above to answer the question accurately
2. If the answer is clearly in the documents, cite the source
3. If the documents don't contain the answer, say so and answer from general knowledge
4. Don't make up information that's not in the documents
5. Pay attention to the relevance scores - higher scores are more relevant
        ` : "No uploaded documents available. Answer from general knowledge."}
      `;

        // 4. Stream Response
        const result = await streamText({
            model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
            system: systemPrompt,
            messages,
            onFinish: async ({ text }) => {
                if (user && user.id && chatId) {
                    await prisma.message.create({
                        data: {
                            chatId: chatId,
                            role: 'assistant',
                            content: text
                        }
                    });
                }
            }
        });
        return result.toUIMessageStreamResponse();
    } catch (error) {
        console.error("Chat API Fatal Error:", error);
        return new Response(JSON.stringify({ error: "Failed to process chat request" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}
