import { TrendingTopics } from "@/components/TrendingTopics";
import { MessageSquare, FileText, Zap } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="max-w-6xl mx-auto">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-[#4A3D24]">Welcome back, Scholar.</h1>
                <p className="text-[#786134] mt-1">Your second brain is ready.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {/* Documents Card */}
                <div className="bg-white/70 border border-[#D9C8AA] p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4 mb-3">
                        <div className="p-3 bg-[#FAECCB] border border-[#D9C8AA] rounded-xl text-[#C4A573]">
                            <FileText size={22} />
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-[#786134] uppercase tracking-wide">Documents</h3>
                            <p className="text-2xl font-bold text-[#4A3D24]">12</p>
                        </div>
                    </div>
                    <p className="text-sm text-[#A08050]">Uploaded this semester</p>
                </div>

                {/* Chat Sessions Card */}
                <div className="bg-white/70 border border-[#D9C8AA] p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4 mb-3">
                        <div className="p-3 bg-[#FAECCB] border border-[#D9C8AA] rounded-xl text-[#C4A573]">
                            <MessageSquare size={22} />
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-[#786134] uppercase tracking-wide">Chat Sessions</h3>
                            <p className="text-2xl font-bold text-[#4A3D24]">48</p>
                        </div>
                    </div>
                    <p className="text-sm text-[#A08050]">Last active: 2 mins ago</p>
                </div>

                {/* Focus Score Card */}
                <div className="bg-white/70 border border-[#D9C8AA] p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4 mb-3">
                        <div className="p-3 bg-[#FAECCB] border border-[#D9C8AA] rounded-xl text-[#CAA662]">
                            <Zap size={22} />
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-[#786134] uppercase tracking-wide">Focus Score</h3>
                            <p className="text-2xl font-bold text-[#CAA662]">85%</p>
                        </div>
                    </div>
                    <p className="text-sm text-[#A08050]">Top 10% of class</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <h2 className="text-xl font-bold text-[#4A3D24] mb-4">Recent Activity</h2>
                    <div className="bg-white/70 border border-[#D9C8AA] rounded-2xl p-6 min-h-[300px] flex items-center justify-center text-[#A08050] shadow-sm">
                        Activity Feed Graph Placeholder
                    </div>
                </div>
                <div>
                    <TrendingTopics />
                </div>
            </div>
        </div>
    );
}
