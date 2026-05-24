import { TrendingUp } from "lucide-react";

export function TrendingTopics() {
    const topics = [
        { name: "Quantum Mechanics", count: 120 },
        { name: "Data Structures", count: 98 },
        { name: "Organic Chemistry", count: 85 },
        { name: "Macroeconomics", count: 72 },
        { name: "Linear Algebra", count: 65 },
    ];

    return (
        <div>
            <h2 className="text-xl font-bold text-[#4A3D24] mb-4">Trending Now</h2>
            <div className="bg-white/70 border border-[#D9C8AA] rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                    <TrendingUp className="text-[#CAA662]" size={18} />
                    <span className="text-sm font-semibold text-[#786134] uppercase tracking-wide">Top Topics</span>
                </div>

                <div className="space-y-4">
                    {topics.map((topic, i) => (
                        <div key={topic.name} className="flex items-center justify-between group cursor-pointer">
                            <div className="flex items-center gap-3">
                                <span className="text-[#C4A573] font-mono text-sm w-5 font-bold">0{i + 1}</span>
                                <span className="text-[#4A3D24] font-medium group-hover:text-[#CAA662] transition-colors">
                                    {topic.name}
                                </span>
                            </div>
                            <span className="text-xs text-[#786134] bg-[#FAECCB] border border-[#D9C8AA] px-2.5 py-1 rounded-full font-medium">
                                {topic.count} queries
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
