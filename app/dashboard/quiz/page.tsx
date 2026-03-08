"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { BookOpen, CheckCircle, BrainCircuit, RefreshCcw, Loader2 } from "lucide-react";

interface DocumentInfo {
    filename: string;
}

interface Question {
    id: string;
    type: "mcq" | "theory";
    question: string;
    options?: string[];
    answer: string;
}

interface QuizData {
    title: string;
    questions: Question[];
}

interface FeedbackResult {
    id: string;
    isCorrect: boolean;
    feedback: string;
}

interface EvaluationData {
    results: FeedbackResult[];
    score: number;
    overallFeedback: string;
}

export default function QuizPage() {
    const [view, setView] = useState<"setup" | "taking" | "results">("setup");

    // Setup state
    const [availableSubjects] = useState<string[]>([
        "Compiler Design",
        "Soft Computing",
        "Data Science",
        "Object Oriented Analysis and Design",
        "Information Security"
    ]);
    const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
    const [questionType, setQuestionType] = useState<"mcq" | "theory" | "mixed">("mixed");
    const [isGenerating, setIsGenerating] = useState(false);

    // Quiz state
    const [quizData, setQuizData] = useState<QuizData | null>(null);
    const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
    const [isEvaluating, setIsEvaluating] = useState(false);

    // Results state
    const [evaluation, setEvaluation] = useState<EvaluationData | null>(null);


    const toggleSubject = (subject: string) => {
        if (selectedSubjects.includes(subject)) {
            setSelectedSubjects(selectedSubjects.filter(s => s !== subject));
        } else {
            setSelectedSubjects([...selectedSubjects, subject]);
        }
    };

    const handleGenerateQuiz = async () => {
        if (selectedSubjects.length === 0) {
            alert("Please select at least one subject to generate the quiz.");
            return;
        }

        setIsGenerating(true);
        try {
            const res = await fetch("/api/quiz/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    subjects: selectedSubjects,
                    questionType: questionType,
                    count: 5 // Defaulting to 5 for now
                })
            });

            if (!res.ok) throw new Error("Failed to generate quiz");

            const data: QuizData = await res.json();
            setQuizData(data);
            setUserAnswers({});
            setView("taking");
        } catch (error) {
            console.error(error);
            alert("An error occurred while generating the quiz. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleAnswerChange = (questionId: string, answer: string) => {
        setUserAnswers(prev => ({
            ...prev,
            [questionId]: answer
        }));
    };

    const handleSubmitQuiz = async () => {
        if (!quizData) return;

        // Check if all questions are answered
        const unanswered = quizData.questions.some(q => !userAnswers[q.id] || userAnswers[q.id].trim() === '');
        if (unanswered) {
            if (!confirm("You have unanswered questions. Are you sure you want to submit?")) {
                return;
            }
        }

        setIsEvaluating(true);
        try {
            const res = await fetch("/api/quiz/evaluate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    quiz: quizData,
                    userAnswers: userAnswers
                })
            });

            if (!res.ok) throw new Error("Failed to evaluate quiz");

            const data: EvaluationData = await res.json();
            setEvaluation(data);
            setView("results");
        } catch (error) {
            console.error(error);
            alert("An error occurred while evaluating the quiz.");
        } finally {
            setIsEvaluating(false);
        }
    };

    const resetQuiz = () => {
        setQuizData(null);
        setUserAnswers({});
        setEvaluation(null);
        setView("setup");
    };

    return (
        <div className="max-w-4xl mx-auto pb-20">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Quiz Master</h1>
                    <p className="text-[#B88B4A] font-medium mt-1">Test your knowledge with AI-generated assessments.</p>
                </div>
                {view !== "setup" && (
                    <button
                        onClick={resetQuiz}
                        className="flex items-center gap-2 px-4 py-2 border border-[#B88B4A] text-[#B88B4A] rounded-xl hover:bg-[#B88B4A] hover:text-white transition-colors"
                    >
                        <RefreshCcw size={18} />
                        <span>New Quiz</span>
                    </button>
                )}
            </div>

            {/* SETUP VIEW */}
            {view === "setup" && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-white/40 border border-[#D9C8AA] p-8 rounded-2xl backdrop-blur-sm shadow-sm">
                        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-6">
                            <BookOpen className="text-[#B88B4A]" />
                            <span>1. Select Subjects</span>
                        </h2>

                        <div className="flex flex-wrap gap-3">
                            {availableSubjects.map(subject => (
                                <button
                                    key={subject}
                                    onClick={() => toggleSubject(subject)}
                                    className={`px-4 py-2 rounded-xl transition-all border ${selectedSubjects.includes(subject)
                                        ? 'bg-[#B88B4A] text-white border-[#B88B4A] shadow-md'
                                        : 'bg-white/80 text-gray-700 border-gray-300 hover:border-[#B88B4A] hover:text-[#B88B4A]'
                                        }`}
                                >
                                    {subject}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white/40 border border-[#D9C8AA] p-8 rounded-2xl backdrop-blur-sm shadow-sm">
                        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-6">
                            <BrainCircuit className="text-[#B88B4A]" />
                            <span>2. Configure Quiz Style</span>
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {[
                                { id: "mcq", label: "Multiple Choice", desc: "Test your recognition" },
                                { id: "theory", label: "Theory Only", desc: "Test your recall & writing" },
                                { id: "mixed", label: "Mixed Match", desc: "A balanced assessment" }
                            ].map((type) => (
                                <button
                                    key={type.id}
                                    onClick={() => setQuestionType(type.id as "mcq" | "theory" | "mixed")}
                                    className={`p-4 text-left rounded-xl transition-all border ${questionType === type.id
                                        ? 'bg-white border-[#B88B4A] shadow-md ring-1 ring-[#B88B4A]'
                                        : 'bg-white/50 border-gray-200 hover:border-[#D9C8AA]'
                                        }`}
                                >
                                    <div className="font-bold text-gray-800">{type.label}</div>
                                    <div className="text-sm text-gray-500 mt-1">{type.desc}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={handleGenerateQuiz}
                        disabled={isGenerating || selectedSubjects.length === 0}
                        className="w-full py-4 bg-[#B88B4A] text-white font-bold rounded-xl shadow-lg hover:bg-[#9E7339] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex justify-center items-center gap-2 text-lg"
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="animate-spin" />
                                <span>Generating your intelligent quiz...</span>
                            </>
                        ) : (
                            <>
                                <Zap className="fill-current" size={20} />
                                <span>Generate Quiz</span>
                            </>
                        )}
                    </button>
                </div>
            )}

            {/* TAKING VIEW */}
            {view === "taking" && quizData && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-[#FAECCB] border border-[#D9C8AA] p-6 rounded-2xl text-center shadow-sm">
                        <h2 className="text-2xl font-bold text-gray-900">{quizData.title}</h2>
                        <p className="text-gray-600 mt-2">Answer the following questions to the best of your ability.</p>
                    </div>

                    <div className="space-y-6">
                        {quizData.questions.map((q, index) => (
                            <div key={q.id} className="bg-white border border-[#D9C8AA] p-6 md:p-8 rounded-2xl shadow-sm">
                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0 w-8 h-8 bg-[#EEDBA5] text-[#B88B4A] flex items-center justify-center font-bold rounded-lg pt-0.5">
                                        {index + 1}
                                    </div>
                                    <div className="w-full">
                                        <h3 className="text-lg font-medium text-gray-800 mb-4">{q.question}</h3>

                                        {q.type === 'mcq' && q.options ? (
                                            <div className="space-y-3">
                                                {q.options.map((option, oIdx) => (
                                                    <label
                                                        key={oIdx}
                                                        className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer border transition-colors ${userAnswers[q.id] === option
                                                            ? 'bg-blue-50 border-blue-400'
                                                            : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                                                            }`}
                                                    >
                                                        <input
                                                            type="radio"
                                                            name={`question-${q.id}`}
                                                            value={option}
                                                            checked={userAnswers[q.id] === option}
                                                            onChange={() => handleAnswerChange(q.id, option)}
                                                            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                                        />
                                                        <span className="text-gray-700">{option}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        ) : (
                                            <textarea
                                                className="w-full border border-gray-300 rounded-xl p-4 bg-gray-50 text-gray-800 min-h-[120px] focus:ring-2 focus:ring-[#B88B4A] focus:border-transparent outline-none transition-all"
                                                placeholder="Type your theory explanation here..."
                                                value={userAnswers[q.id] || ''}
                                                onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-end pt-4">
                        <button
                            onClick={handleSubmitQuiz}
                            disabled={isEvaluating}
                            className="px-8 py-3 bg-[#111111] text-white font-bold rounded-xl shadow-lg hover:bg-black disabled:opacity-50 transition-all flex items-center gap-2"
                        >
                            {isEvaluating ? (
                                <>
                                    <Loader2 className="animate-spin" size={20} />
                                    <span>Evaluating Answers...</span>
                                </>
                            ) : (
                                <>
                                    <span>Submit for Grading</span>
                                    <CheckCircle size={20} />
                                </>
                            )}
                        </button>
                    </div>
                </div>
            )}

            {/* RESULTS VIEW */}
            {view === "results" && evaluation && quizData && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-white border border-[#D9C8AA] p-8 rounded-2xl text-center shadow-md relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#B88B4A] to-[#EEDBA5]"></div>
                        <h2 className="text-4xl font-black text-gray-900 mb-2">{evaluation.score}%</h2>
                        <h3 className="text-xl font-bold text-[#B88B4A] mb-4">Final Score</h3>
                        <p className="text-gray-700 max-w-2xl mx-auto leading-relaxed">{evaluation.overallFeedback}</p>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-gray-800 border-b border-[#D9C8AA] pb-2">Detailed Feedback</h3>
                        {quizData.questions.map((q, index) => {
                            const result = evaluation.results.find(r => r.id === q.id);
                            if (!result) return null;

                            return (
                                <div key={q.id} className={`border p-6 rounded-2xl shadow-sm ${result.isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                                    <div className="flex items-start gap-4">
                                        <div className={`flex-shrink-0 w-8 h-8 flex items-center justify-center font-bold rounded-full text-white ${result.isCorrect ? 'bg-green-500' : 'bg-red-500'}`}>
                                            {index + 1}
                                        </div>
                                        <div className="w-full">
                                            <h4 className="text-lg font-medium text-gray-900 mb-2">{q.question}</h4>

                                            <div className="bg-white/60 p-4 rounded-xl border border-black/5 mb-4 text-gray-800">
                                                <span className="font-semibold text-gray-500 text-sm uppercase tracking-wider block mb-1">Your Answer:</span>
                                                {userAnswers[q.id] || <span className="italic text-gray-400">No answer provided</span>}
                                            </div>

                                            {!result.isCorrect && q.type === 'mcq' && (
                                                <div className="bg-green-100 p-4 rounded-xl border border-green-200 mb-4 text-green-900">
                                                    <span className="font-semibold text-green-700 text-sm uppercase tracking-wider block mb-1">Correct Answer:</span>
                                                    {q.answer}
                                                </div>
                                            )}

                                            <div className="flex gap-2 items-start text-gray-700">
                                                <BrainCircuit className={`shrink-0 mt-0.5 ${result.isCorrect ? 'text-green-600' : 'text-red-600'}`} size={18} />
                                                <p className="leading-relaxed">{result.feedback}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}

// Placeholder components since lucide imports at top might not cover this if missing
function Zap({ className, size }: { className?: string, size?: number }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
}
