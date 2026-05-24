"use client";

import { Home, Library, MessageSquare, LogOut, GraduationCap, MoreHorizontal, Trash2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { signout } from "@/app/login/actions";

const NAV_ITEMS = [
    { label: "Dashboard", href: "/dashboard", icon: Home },
    { label: "Knowledge Vault", href: "/dashboard/vault", icon: Library },
    { label: "AI Tutor", href: "/dashboard/chat", icon: MessageSquare },
    { label: "Quiz Master", href: "/dashboard/quiz", icon: GraduationCap },
];

interface SidebarProps {
    onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const [chats, setChats] = useState<any[]>([]);
    const [isLoadingChats, setIsLoadingChats] = useState(true);
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    const fetchChats = async () => {
        try {
            const res = await fetch('/api/chats');
            if (res.ok) {
                const data = await res.json();
                setChats(data.chats || []);
            }
        } catch (error) {
            console.error("Failed to fetch chats:", error);
        } finally {
            setIsLoadingChats(false);
        }
    };

    useEffect(() => {
        fetchChats();
        window.addEventListener('chat-created', fetchChats);
        return () => window.removeEventListener('chat-created', fetchChats);
    }, [pathname]);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setOpenMenuId(null);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleDeleteChat = async (e: React.MouseEvent, chatId: string) => {
        e.preventDefault();
        e.stopPropagation();
        setOpenMenuId(null);

        const res = await fetch(`/api/chats/${chatId}`, { method: 'DELETE' });
        if (res.ok) {
            setChats(prev => prev.filter(c => c.id !== chatId));
            // If we're currently viewing the deleted chat, go back to chat home
            if (pathname === `/dashboard/chat/${chatId}`) {
                router.push('/dashboard/chat');
            }
        }
    };

    const handleSignOut = async () => {
        await signout();
    };

    return (
        <aside className="w-full h-full border-r border-[#D9C8AA] bg-[#FAECCB] flex flex-col p-4 text-gray-800">
            <div className="mb-2 w-full flex justify-start relative">
                <div className="w-40 h-40 relative -mt-4">
                    <Image
                        src="/assets/logo_transparent.png"
                        alt="Athena Logo"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>
            </div>

            <nav className="flex-1 space-y-2 px-1 overflow-y-auto">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={onClose}
                            className={clsx(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 border",
                                isActive
                                    ? "bg-[#EEDBA5] shadow-sm border-[#D9C8AA] text-gray-900 font-bold"
                                    : "border-transparent text-gray-600 hover:bg-[#F0DEB4] hover:text-gray-900 font-medium"
                            )}
                        >
                            <item.icon size={20} className={isActive ? "text-gray-800" : "text-gray-500"} />
                            <span className="text-sm">{item.label}</span>
                        </Link>
                    );
                })}

                <div className="pt-4 mt-2 border-t border-[#D9C8AA]/50">
                    <div className="flex items-center justify-between px-3 mb-2">
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Recent Chats</span>
                        <button
                            onClick={() => {
                                router.push('/dashboard/chat');
                                onClose?.();
                            }}
                            className="p-1 hover:bg-[#EEDBA5] rounded-md transition-colors"
                            title="New Chat"
                        >
                            <MessageSquare size={14} className="text-gray-600" />
                        </button>
                    </div>

                    <div className="space-y-1" ref={menuRef}>
                        {isLoadingChats ? (
                            <div className="px-3 py-2 text-xs text-gray-500">Loading chats...</div>
                        ) : chats.length === 0 ? (
                            <div className="px-3 py-2 text-xs text-gray-500">No recent chats</div>
                        ) : (
                            chats.map(chat => {
                                const isActive = pathname === `/dashboard/chat/${chat.id}`;
                                const isMenuOpen = openMenuId === chat.id;
                                return (
                                    <div key={chat.id} className="relative group">
                                        <Link
                                            href={`/dashboard/chat/${chat.id}`}
                                            onClick={onClose}
                                            className={clsx(
                                                "flex items-center pr-8 pl-3 py-2 rounded-lg text-sm transition-colors w-full",
                                                isActive
                                                    ? "bg-[#D9C8AA]/40 text-gray-900 font-medium"
                                                    : "text-gray-600 hover:bg-[#EEDBA5]/50 hover:text-gray-900"
                                            )}
                                        >
                                            <span className="truncate">{chat.title}</span>
                                        </Link>

                                        {/* Three-dot menu button — visible on hover or when menu is open */}
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setOpenMenuId(isMenuOpen ? null : chat.id);
                                            }}
                                            className={clsx(
                                                "absolute right-1 top-1/2 -translate-y-1/2 p-1 rounded-md transition-all",
                                                "text-gray-400 hover:text-gray-700 hover:bg-[#D9C8AA]/60",
                                                isMenuOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                                            )}
                                        >
                                            <MoreHorizontal size={14} />
                                        </button>

                                        {/* Dropdown menu */}
                                        {isMenuOpen && (
                                            <div className="absolute right-0 top-full mt-1 z-50 bg-white border border-[#D9C8AA] rounded-xl shadow-lg overflow-hidden w-36">
                                                <button
                                                    onClick={(e) => handleDeleteChat(e, chat.id)}
                                                    className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                                                >
                                                    <Trash2 size={14} />
                                                    Delete chat
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </nav>

            <div className="border-t border-[#D9C8AA] pt-4 mt-auto">
                <button
                    onClick={handleSignOut}
                    className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 hover:text-red-500 hover:bg-white/40 rounded-xl transition-colors font-medium"
                >
                    <LogOut size={20} />
                    <span className="text-sm">Sign Out</span>
                </button>
            </div>
        </aside>
    );
}
