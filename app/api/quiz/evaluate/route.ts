import { createGroq } from "@ai-sdk/groq";
import { generateObject } from "ai";
import { z } from "zod";

const groq = createGroq({
    apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
    try {
        const { quiz, userAnswers } = await req.json();

        if (!quiz || !userAnswers) {
            return new Response(JSON.stringify({ error: "Missing quiz data or answers" }), { status: 400 });
        }

        const prompt = `
You are an expert tutor tasked with evaluating a student's quiz submission.

Here is the quiz they were given:
${JSON.stringify(quiz, null, 2)}

Here are the user's answers (keyed by question ID):
${JSON.stringify(userAnswers, null, 2)}

Evaluate their performance. For each question, determine if they were correct (true/false).
For theory/open-ended questions, be flexible but ensure the core concepts are met.
Provide a brief, constructive feedback string for EACH question explaining why it was right or wrong.
Finally, provide an overall score out of 100 and a short overall feedback summary.
`;

        const { object } = await generateObject({
            model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
            schema: z.object({
                results: z.array(z.object({
                    id: z.string(),
                    isCorrect: z.boolean(),
                    feedback: z.string()
                })),
                score: z.number().describe("Score out of 100"),
                overallFeedback: z.string()
            }),
            prompt: prompt,
        });

        return new Response(JSON.stringify(object), {
            headers: { "Content-Type": "application/json" },
        });
    } catch (error: any) {
        console.error("Quiz evaluation error:", error);
        return new Response(JSON.stringify({ error: "Failed to evaluate quiz" }), { status: 500 });
    }
}
