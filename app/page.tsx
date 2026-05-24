import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[#FDF5E6] text-[#4A3D24] font-sans selection:bg-[#CAA662] selection:text-white overflow-hidden">
            {/* Navbar */}
            <nav className="absolute top-0 w-full p-6 flex justify-between items-center z-50">
                <div className="flex items-center gap-3">
                    <div className="w-24 h-24 relative">
                        <Image src="/assets/logo_transparent.png" alt="Athena Logo" fill className="object-contain" />
                    </div>
                    {/* <span className="font-extrabold text-2xl tracking-tight text-[#B88B4A]">Athena</span> */}
                </div>
                <div>
                    <Link href="/login" className="text-[#786134] font-semibold hover:text-[#4A3D24] transition-colors mr-6">Log in</Link>
                    <Link href="/signup" className="px-6 py-2.5 bg-[#CAA662] text-white rounded-full font-bold hover:bg-[#B89454] transition-all shadow-md hover:shadow-lg">Get Started</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative flex flex-col items-center justify-center min-h-screen px-4 pt-24 pb-12">

                {/* Background decorative glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FAECCB] rounded-full blur-[100px] opacity-70 -z-10"></div>

                <div className="text-center z-10 max-w-4xl mx-auto mb-8 relative">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EEDBA5]/60 border border-[#D9C8AA] text-[#786134] text-sm font-bold mb-6 backdrop-blur-sm shadow-sm hover:scale-105 transition-transform cursor-default">
                        <Sparkles size={16} className="text-[#CAA662]" />
                        <span>Meet your new AI Tutor</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-[#4A3D24] mb-6 drop-shadow-sm leading-tight">
                        Wisdom at your <br className="hidden md:block" />
                        <span className="text-[#CAA662] relative">
                            fingertips.
                            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00021 6.82025C51.5209 -0.669862 135.807 -1.61111 198.243 6.82025" stroke="#CAA662" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-[#786134] max-w-2xl mx-auto font-medium">
                        Athena is your personal AI scholar. Upload your syllabus, chat with expert personas, and master your subjects with an intelligent second brain.
                    </p>
                </div>

                {/* Athena Hero Image centered */}
                <div className="relative w-full max-w-3xl h-[450px] md:h-[550px] z-20 hover:scale-[1.02] transition-transform duration-500 ease-out flex-shrink-0">
                    <Image
                        src="/assets/athena_hero.png"
                        alt="Athena Welcoming You"
                        fill
                        className="object-contain drop-shadow-2xl"
                        priority
                    />
                </div>

                {/* CTA Button */}
                <div className="relative z-30 -mt-8 md:-mt-12">
                    <Link href="/dashboard" className="group flex items-center gap-3 px-8 py-4 bg-[#4A3D24] text-[#FDF5E6] rounded-full font-bold text-lg hover:bg-[#3A2D14] shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 ring-4 ring-[#FDF5E6]">
                        <BookOpen size={22} className="text-[#CAA662]" />
                        Start Studying Now
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

            </main>
        </div>
    );
}
