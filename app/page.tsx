import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="h-screen bg-[#FDF5E6] text-[#4A3D24] font-sans selection:bg-[#CAA662] selection:text-white overflow-hidden flex flex-col">

            {/* Navbar */}
            <nav className="flex-none w-full px-8 md:px-16 py-3 flex justify-between items-center z-50">
                <div className="flex items-center gap-3">
                    <div className="w-30 h-30 relative">
                        <Image src="/assets/logo_transparent.png" alt="Athena Logo" fill className="object-contain" />
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Link href="/login" className="text-[#786134] font-semibold hover:text-[#4A3D24] transition-colors px-4 py-2 text-sm">Log in</Link>
                    <Link href="/signup" className="px-5 py-2 bg-[#CAA662] text-white rounded-full font-bold hover:bg-[#B89454] transition-all shadow-md hover:shadow-lg text-sm">Get Started</Link>
                </div>
            </nav>

            {/* Hero Section — fills remaining height, two columns */}
            <main className="relative flex-1 flex items-stretch px-8 md:px-16 lg:px-24 overflow-hidden">

                {/* Background decorative glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#FAECCB] rounded-full blur-[120px] opacity-60 -z-10 pointer-events-none" />

                {/* Left Column — Text & CTA */}
                <div className="flex-1 z-10 flex flex-col justify-center max-w-xl pr-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EEDBA5]/60 border border-[#D9C8AA] text-[#786134] text-sm font-bold mb-5 backdrop-blur-sm shadow-sm hover:scale-105 transition-transform cursor-default w-fit">
                        <Sparkles size={14} className="text-[#CAA662]" />
                        <span>Meet your new AI Tutor</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-[#4A3D24] mb-4 drop-shadow-sm leading-[1.1]">
                        Wisdom at<br />your{" "}
                        <span className="text-[#CAA662] relative inline-block">
                            fingertips.
                            <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2.00021 6.82025C51.5209 -0.669862 135.807 -1.61111 198.243 6.82025" stroke="#CAA662" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </h1>

                    <p className="text-base md:text-lg text-[#786134] max-w-md font-medium mb-8 leading-relaxed">
                        Athena is your personal AI scholar. Upload your syllabus, chat with expert personas, and master your subjects with an intelligent second brain.
                    </p>

                    <div>
                        <Link
                            href="/dashboard"
                            className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#4A3D24] text-[#FDF5E6] rounded-full font-bold text-base hover:bg-[#3A2D14] shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
                        >
                            <BookOpen size={20} className="text-[#CAA662]" />
                            Start Studying Now
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>

                {/* Right Column — Athena Hero Image, anchored to bottom so full figure shows */}
                <div className="flex-1 relative flex items-end justify-center z-10 pointer-events-none">
                    <div className="relative w-full h-[95%] max-w-lg hover:scale-[1.02] transition-transform duration-500 ease-out pointer-events-auto">
                        <Image
                            src="/assets/athena_hero.png"
                            alt="Athena Welcoming You"
                            fill
                            className="object-contain object-bottom drop-shadow-2xl"
                            priority
                        />
                    </div>
                </div>

            </main>
        </div>
    );
}
