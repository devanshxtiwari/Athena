'use client';

import Link from 'next/link';
import { signup } from '../login/actions';
import { useSearchParams } from 'next/navigation';
import { Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useState, Suspense } from 'react';

function SignupContent() {
    const searchParams = useSearchParams();
    const error = searchParams.get('error');
    const [isLoading, setIsLoading] = useState(false);

    return (
        <div className="w-full max-w-md bg-white border border-[#D9C8AA] rounded-2xl p-8 shadow-xl relative z-10">
            <div className="flex justify-center mb-6">
                <div className="w-24 h-24 relative">
                    <Image
                        src="/assets/logo_transparent.png"
                        alt="Athena Logo"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>
            </div>

            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold tracking-tight text-[#4A3D24] mb-2">Create Account</h1>
                <p className="text-gray-500 text-sm">Join Athena and start learning smarter.</p>
            </div>

            {error && (
                <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm text-center">
                    {error}
                </div>
            )}

            <form action={(formData) => {
                setIsLoading(true);
                signup(formData).finally(() => setIsLoading(false));
            }} className="space-y-5">
                <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 ml-1">Full Name</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            name="name"
                            required
                            className="block w-full pl-10 pr-3 py-3 border border-[#D9C8AA] rounded-xl focus:ring-2 focus:ring-[#C4A573] focus:border-[#C4A573] sm:text-sm transition-colors text-gray-900 bg-[#FDF5E6]/30"
                            placeholder="John Doe"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 ml-1">Email Address</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="email"
                            name="email"
                            required
                            className="block w-full pl-10 pr-3 py-3 border border-[#D9C8AA] rounded-xl focus:ring-2 focus:ring-[#C4A573] focus:border-[#C4A573] sm:text-sm transition-colors text-gray-900 bg-[#FDF5E6]/30"
                            placeholder="you@example.com"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 ml-1">Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="password"
                            name="password"
                            required
                            minLength={6}
                            className="block w-full pl-10 pr-3 py-3 border border-[#D9C8AA] rounded-xl focus:ring-2 focus:ring-[#C4A573] focus:border-[#C4A573] sm:text-sm transition-colors text-gray-900 bg-[#FDF5E6]/30"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-[#CAA662] hover:bg-[#B89454] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#CAA662] transition-all disabled:opacity-70 disabled:cursor-not-allowed group mt-2"
                >
                    {isLoading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        <>
                            Create Account
                            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                    )}
                </button>
            </form>

            <div className="mt-8 text-center text-sm text-gray-600">
                Already have an account?{' '}
                <Link href="/login" className="font-bold text-[#C4A573] hover:text-[#A88B52] transition-colors">
                    Sign in here
                </Link>
            </div>
        </div>
    );
}

export default function SignupPage() {
    return (
        <div className="min-h-screen bg-[#FDF5E6] flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#EEDBA5] rounded-full blur-[100px] opacity-40 mix-blend-multiply pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#D9C8AA] rounded-full blur-[100px] opacity-40 mix-blend-multiply pointer-events-none" />

            <Suspense fallback={<div>Loading...</div>}>
                <SignupContent />
            </Suspense>
        </div>
    );
}
