"use server";

import { HfInference } from "@huggingface/inference";
import { supabase } from "@/lib/supabase";
import pdf from "pdf-parse";
import { createGroq } from "@ai-sdk/groq";
import { generateText } from "ai";
// @ts-ignore
import { convertPdfToImages } from "@/lib/pdf-to-image";

// Initialize Hugging Face client
const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

export async function uploadDocument(formData: FormData) {
    try {
        const file = formData.get("file") as File;
        const vaultInput = formData.get("vault") as string | null;

        if (!file) {
            return { success: false, error: "No file provided" };
        }
        if (!vaultInput) {
            return { success: false, error: "No vault selected" };
        }

        console.log(`Processing file: ${file.name}, type: ${file.type}, size: ${file.size} bytes`);

        let text = "";
        const isImage = file.type.startsWith("image/");
        const isPdf = file.type === "application/pdf";

        if (isPdf) {
            // 1. Extract text from PDF (Hybrid Approach)
            try {
                const arrayBuffer = await file.arrayBuffer();
                const buffer = Buffer.from(arrayBuffer);

                // Use standard text extraction as a fallback
                const pdfData = await pdf(buffer);
                const rawText = pdfData.text;

                // Multimodal Approach: Layout-Aware Vision Extraction
                let visionText = "";
                let visionSuccess = false;

                if (process.env.GROQ_API_KEY) {
                    try {
                        console.log("Starting full PDF Multimodal processing...");

                        // Convert PDF pages to images using pure JS helper
                        const allImages = await convertPdfToImages(buffer);

                        const groq = createGroq({ apiKey: process.env.GROQ_API_KEY });
                        let pagePromises = [];

                        for (let i = 0; i < allImages.length; i++) {
                            const imgBuffer = allImages[i];
                            const base64Image = Buffer.from(imgBuffer).toString('base64');

                            console.log(`Analyzing PDF Page ${i + 1}/${allImages.length} with Vision...`);

                            try {
                                const result = await generateText({
                                    model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
                                    messages: [
                                        {
                                            role: "user",
                                            content: [
                                                {
                                                    type: "text",
                                                    text: `Convert this PDF page (Page ${i + 1}) into clean Markdown. Transcribe all text accurately exactly as it appears, preserving the structure, headings, paragraphs, and list formatting. If there are any images, charts, or diagrams on the page, provide a detailed textual description of them inline where they appear. Do not summarize, output the full content of the page.`
                                                },
                                                { type: "image", image: `data:image/png;base64,${base64Image}` }
                                            ],
                                        },
                                    ],
                                });
                                visionText += `\n${result.text}\n`;
                                visionSuccess = true;

                                // Delay to prevent strict rate limit
                                await new Promise(resolve => setTimeout(resolve, 800));
                            } catch (pageErr: any) {
                                console.warn(`Failed to analyze page ${i + 1}: ${pageErr.message}`);
                            }
                        }
                    } catch (visionErr: any) {
                        console.error("PDF Vision failed:", visionErr);
                    }
                }

                // If vision analysis successfully captured content, use it. Otherwise, fallback to raw text.
                // The Vision output provides high-quality markdown that chunks much better.
                if (visionSuccess && visionText.trim().length > 0) {
                    text = visionText;
                } else {
                    console.log("Falling back to raw PDF text extraction.");
                    text = rawText;
                }

                if (!text || text.trim().length === 0) {
                    return { success: false, error: "No text extracted from PDF." };
                }
            } catch (err: any) {
                console.error("PDF Parsing failed:", err);
                return { success: false, error: "Failed to parse PDF file." };
            }
        } else if (isImage) {
            // 2. Process Image with Groq Vision
            if (!process.env.GROQ_API_KEY) {
                console.error("Missing Groq API Key");
                return { success: false, error: "Groq API Key is missing. Cannot process images." };
            }

            try {
                const groq = createGroq({
                    apiKey: process.env.GROQ_API_KEY,
                });

                const arrayBuffer = await file.arrayBuffer();
                const base64Data = Buffer.from(arrayBuffer).toString("base64");

                // Use Llama 4 Scout model
                const result = await generateText({
                    model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
                    messages: [
                        {
                            role: "user",
                            content: [
                                { type: "text", text: "Analyze this image in detail. Extract all visible text and describe any diagrams, charts, or visual elements comprehensively. Return the information as structured text." },
                                { type: "image", image: `data:${file.type};base64,${base64Data}` }
                            ],
                        },
                    ],
                });

                text = result.text;
                // append some metadata about it being an image description
                text = `[Image Description for ${file.name}]\n${text}`;

                console.log(`Generated description for image ${file.name}, length: ${text.length}`);
            } catch (err: any) {
                console.error("Groq Image processing failed:", err);
                return { success: false, error: `Image processing failed: ${err.message}. Ensure your GROQ_API_KEY is valid.` };
            }
        } else {
            return { success: false, error: "Unsupported file type. Please upload a PDF or an Image (JPG/PNG/WEBP)." };
        }

        if (!text || text.trim().length === 0) {
            return { success: false, error: "No content extracted from file." };
        }

        // 3. Split text into chunks using Recursive Character Splitting
        // We use a larger chunk size for semantic completeness
        const chunks = recursiveTextSplitter(text, 1000, 200);
        console.log(`Generated ${chunks.length} chunks from ${file.name}`);

        // 4. Generate embeddings and store in Supabase
        let successCount = 0;

        for (let i = 0; i < chunks.length; i++) {
            const chunk = chunks[i];

            try {
                // Generate embedding using Hugging Face (BAAI/bge-small-en-v1.5 - 384 dimensions)
                const embeddingResponse = await hf.featureExtraction({
                    model: "BAAI/bge-small-en-v1.5",
                    inputs: chunk,
                });

                // Convert to array if needed
                const embedding = Array.isArray(embeddingResponse)
                    ? embeddingResponse
                    : Array.from(embeddingResponse as any);

                // Store in Supabase
                const { error } = await supabase.from("documents").insert({
                    content: chunk,
                    metadata: {
                        filename: file.name,
                        fileType: file.type,
                        chunkIndex: i,
                        totalChunks: chunks.length,
                        uploadedAt: new Date().toISOString(),
                        vault: vaultInput,
                    },
                    embedding: embedding,
                });

                if (error) {
                    console.error(`Error storing chunk ${i}:`, error);
                    // We continue even if one chunk fails, but log it
                } else {
                    successCount++;
                }

                // Add a small delay to avoid rate limits if many chunks
                if (i % 10 === 0) await new Promise(r => setTimeout(r, 100));

            } catch (embeddingError: any) {
                console.error(`Error generating embedding for chunk ${i}:`, embeddingError);
            }
        }

        if (successCount === 0) {
            return { success: false, error: "Failed to store any chunks to the database." };
        }

        console.log(`Successfully locally stored ${successCount}/${chunks.length} chunks for ${file.name}`);
        return { success: true, chunks: successCount };
    } catch (error: any) {
        console.error("Upload error:", error);
        return { success: false, error: error.message || "Upload failed" };
    }
}

// Improved Recursive Character Text Splitter
function recursiveTextSplitter(
    text: string,
    chunkSize: number,
    chunkOverlap: number
): string[] {
    const separators = ["\n\n", "\n", ".", "!", "?", " ", ""];
    const chunks: string[] = [];
    let currentChunk = "";

    // Normalize text
    text = text.replace(/\r\n/g, "\n");

    // Helper to add a chunk
    const addChunk = (chunk: string) => {
        if (chunk.trim().length > 0) {
            chunks.push(chunk.trim());
        }
    };

    // First split by paragraphs
    const paragraphs = text.split("\n\n");

    for (const paragraph of paragraphs) {
        // If paragraph fits, add to current chunk or start new
        if ((currentChunk.length + paragraph.length + 2) <= chunkSize) {
            currentChunk += (currentChunk ? "\n\n" : "") + paragraph;
        } else {
            // Paragraph itself needs splitting?
            if (paragraph.length > chunkSize) {
                // Push current chunk if exists
                if (currentChunk) {
                    addChunk(currentChunk);
                    currentChunk = "";
                }

                // Split this long paragraph recursively
                const subChunks = splitLongText(paragraph, chunkSize, chunkOverlap, ["\n", ".", " ", ""]);

                // Add all but the last subchunk (which might be growable)
                for (let i = 0; i < subChunks.length - 1; i++) {
                    addChunk(subChunks[i]);
                }
                currentChunk = subChunks[subChunks.length - 1];

            } else {
                // Paragraph fits in a new chunk
                addChunk(currentChunk);
                currentChunk = paragraph;
            }
        }
    }

    if (currentChunk) {
        addChunk(currentChunk);
    }

    return chunks;
}

function splitLongText(text: string, chunkSize: number, chunkOverlap: number, separators: string[]): string[] {
    const finalChunks: string[] = [];
    let separator = separators[0];
    let nextSeparators = separators.slice(1);

    if (separator === undefined) {
        // Base case: just slice by characters
        for (let i = 0; i < text.length; i += (chunkSize - chunkOverlap)) {
            finalChunks.push(text.slice(i, i + chunkSize));
        }
        return finalChunks;
    }

    const parts = text.split(separator);
    let current = "";

    for (const part of parts) {
        const proposed = current ? (current + separator + part) : part;
        if (proposed.length <= chunkSize) {
            current = proposed;
        } else {
            if (current) {
                finalChunks.push(current);
                current = "";
            }

            if (part.length > chunkSize && nextSeparators.length > 0) {
                // Recursively split the part
                const subChunks = splitLongText(part, chunkSize, chunkOverlap, nextSeparators);
                finalChunks.push(...subChunks);
            } else {
                // Force split if no more separators
                if (part.length > chunkSize) {
                    const forcedRequest = splitLongText(part, chunkSize, chunkOverlap, []);
                    finalChunks.push(...forcedRequest);
                } else {
                    current = part;
                }
            }
        }
    }

    if (current) finalChunks.push(current);

    return finalChunks;
}
