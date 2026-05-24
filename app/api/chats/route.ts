import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export async function GET(req: Request) {
    try {
        const session = await auth();
        const user = session?.user;

        if (!user || !user.id) {
            return new Response('Unauthorized', { status: 401 });
        }

        const chats = await prisma.chat.findMany({
            where: { userId: user.id },
            select: {
                id: true,
                title: true,
                createdAt: true,
            },
            orderBy: { createdAt: 'desc' }
        });

        return NextResponse.json({ chats });
    } catch (error) {
        console.error("Fetch chats error:", error);
        return new Response('Internal Server Error', { status: 500 });
    }
}
