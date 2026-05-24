import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { notFound } from 'next/navigation';
import ChatClient from "./ChatClient"

export default async function ChatSpecificPage(props: { params: Promise<{ chatId: string }> }) {
    const params = await props.params;
    const chatId = params.chatId;
    const session = await auth();
    const user = session?.user;

    if (!user || !user.id) {
        return notFound();
    }

    // Verify the chat exists and belongs to the user
    const chat = await prisma.chat.findUnique({
        where: { id: chatId }
    });

    if (!chat || chat.userId !== user.id) {
        return notFound();
    }

    // Fetch initial messages
    const messages = await prisma.message.findMany({
        where: { chatId: chatId },
        orderBy: { createdAt: 'asc' }
    });

    // Format for AI SDK
    const initialMessages = messages.map(m => ({
        id: m.id,
        role: m.role as "user" | "assistant" | "system",
        content: m.content,
    }));

    return <ChatClient chatId={chatId} initialMessages={initialMessages} />;
}
