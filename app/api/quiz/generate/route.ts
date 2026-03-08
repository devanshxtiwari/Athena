import { createGroq } from "@ai-sdk/groq";
import { generateObject } from "ai";
import { supabase } from "@/lib/supabase";
import { z } from "zod";
import { HfInference } from "@huggingface/inference";

const groq = createGroq({
    apiKey: process.env.GROQ_API_KEY,
});

const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { subjects, questionType, count = 5 } = body;

        console.log(`Generating quiz for subjects: ${subjects}, type: ${questionType}`);

        // Try to fetch context using RAG
        let contextText = "";
        try {
            // Embed the subject query
            const embeddingResponse = await hf.featureExtraction({
                model: "BAAI/bge-small-en-v1.5",
                inputs: `Information about topics: ${subjects.join(", ")}.`,
            });
            const embedding = Array.isArray(embeddingResponse) ? embeddingResponse : Array.from(embeddingResponse as any);

            // Fetch from Question Bank or all vaults
            const { data: matches, error } = await supabase.rpc("match_documents", {
                query_embedding: embedding,
                match_threshold: 0.1, // broad threshold
                match_count: 15,
                filter_vault: 'question_bank'
            });

            if (!error && matches && matches.length > 0) {
                // Also optionally fetch from notes/books as fallback context if question bank is weak
                const { data: extraMatches } = await supabase.rpc("match_documents", {
                    query_embedding: embedding,
                    match_threshold: 0.2, // stricter for general info
                    match_count: 10,
                });

                const combinedMatches = [...matches, ...(extraMatches || [])];
                // deduplicate
                const uniqueContext = Array.from(new Map(combinedMatches.map(item => [item.id, item])).values());

                contextText = uniqueContext.map((m: any) => m.content).join("\n\n");
                console.log(`Found ${uniqueContext.length} context chunks for quiz generation`);
            }
        } catch (err) {
            console.error("Failed to retrieve context for quiz generation:", err);
            // We will still try to generate from general LLM knowledge if RAG fails
        }

        const isMcqOnly = questionType === 'mcq';
        const isTheoryOnly = questionType === 'theory';

        const typeInstruction = isMcqOnly
            ? "Create ONLY multiple-choice questions with 4 options. EVERY question MUST be of type 'mcq'."
            : isTheoryOnly
                ? "Create ONLY open-ended theory questions. EVERY question MUST be of type 'theory'."
                : "Create a mix of BOTH multiple-choice and open-ended theory questions (roughly 50/50).";

        const allowedTypes = isMcqOnly
            ? ["mcq"] as const
            : isTheoryOnly
                ? ["theory"] as const
                : ["mcq", "theory"] as const;

        let specificInstructions = "";
        if (isMcqOnly) {
            specificInstructions = "3. For multiple choice, provide exactly 4 options and clearly indicate the correct answer string.\n4. You MUST output the \"options\" array with exactly 4 items for EVERY question. Do NOT omit it.";
        } else if (isTheoryOnly) {
            specificInstructions = "3. For theory questions, define the expected \"answer\" as the key points the student must cover.\n4. IMPORTANT: You MUST output an empty \"options\" array: \"options\": [] for EVERY question. Do NOT omit the \"options\" key.";
        } else {
            specificInstructions = "3. For multiple choice, provide exactly 4 options and clearly indicate the correct answer.\n4. For theory, define the expected \"answer\" as the key points the student must cover.\n5. IMPORTANT: You MUST output the \"options\" array for EVERY question. If the question type is \"theory\", output an empty array: \"options\": []. Do NOT omit the \"options\" key.";
        }

        const prompt = `
You are an expert professor constructing an examination.
Generate a ${count}-question quiz based on the following subjects: ${subjects.join(', ')}.

${contextText ? `Use the following specific course materials to flavor and inform your questions (do NOT copy verbatim, but ensure the concepts are covered accurately):\n=== MATERIAL START ===\n${contextText}\n=== MATERIAL END ===` : 'Rely on your broad, expert general knowledge base.'}

CRITICAL INSTRUCTIONS:
1. ${typeInstruction}
2. Ensure questions are challenging and educational.
${specificInstructions}
        `;

        const { object } = await generateObject({
            model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
            schema: z.object({
                title: z.string().describe("A catchy, thematic title for the quiz"),
                questions: z.array(z.object({
                    id: z.string(),
                    type: z.enum(allowedTypes),
                    question: z.string(),
                    options: z.array(z.string()).describe("Generate exactly 4 options if type is mcq. Return an empty array [] if type is theory. DO NOT OMIT THIS PROPERTY."),
                    answer: z.string().describe("The exact string from options for mcq, or a detailed rubric/expected answer for theory.")
                }))
            }),
            prompt: prompt,
        });

        // Ensure we respect the count (sometimes the LLM outputs more/less)
        if (object.questions.length > count) {
            object.questions = object.questions.slice(0, count);
        }

        return new Response(JSON.stringify(object), {
            headers: { "Content-Type": "application/json" },
        });

    } catch (error: any) {
        console.error("Quiz generation error:", error);
        return new Response(JSON.stringify({ error: "Failed to generate quiz" }), { status: 500 });
    }
}
