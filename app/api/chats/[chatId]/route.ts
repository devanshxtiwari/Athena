import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ chatId: string }> }
) {
    try {
        const session = await auth();
        const user = session?.user;

        if (!user || !user.id) {
            return new Response('Unauthorized', { status: 401 });
        }

        const { chatId } = await params;

        // Verify the chat belongs to the user before deleting
        const chat = await prisma.chat.findUnique({ where: { id: chatId } });

        if (!chat || chat.userId !== user.id) {
            return new Response('Not found', { status: 404 });
        }

        // Delete messages first (cascade would handle this but being explicit)
        await prisma.message.deleteMany({ where: { chatId } });
        await prisma.chat.delete({ where: { id: chatId } });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Delete chat error:', error);
        return new Response('Internal Server Error', { status: 500 });
    }
}
