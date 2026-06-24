import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { simplifyMedicalText } from '@/lib/deepseek';

export async function POST(req: NextRequest) {
  try {
    const { message, chatId, imageBase64 } = await req.json();

    const hasText = typeof message === 'string' && message.trim().length > 0;
    const hasImage = typeof imageBase64 === 'string' && imageBase64.length > 0;

    if (!hasText && !hasImage) {
      return NextResponse.json({ error: 'Text or image is required' }, { status: 400 });
    }

    let chat;

    if (chatId) {
      chat = await prisma.chat.findUnique({ where: { id: chatId } });
      if (!chat) {
        return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
      }
    } else {
      chat = await prisma.chat.create({ data: {} });
    }

    const userContent = hasImage
      ? `${hasText ? message : ''}${hasText && hasImage ? ' [with image]' : '[image attached]'}`
      : message;

    await prisma.message.create({
      data: { role: 'user', content: userContent, chatId: chat.id },
    });

    const explanation = await simplifyMedicalText(message ?? '', imageBase64);

    const botMessage = await prisma.message.create({
      data: { role: 'assistant', content: explanation, chatId: chat.id },
    });

    return NextResponse.json({
      chatId: chat.id,
      message: {
        id: botMessage.id,
        role: botMessage.role,
        content: botMessage.content,
        createdAt: botMessage.createdAt,
      },
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Internal server error';
    console.error('[chat]', error);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const chatId = searchParams.get('chatId');

  if (!chatId) {
    const chats = await prisma.chat.findMany({
      include: { messages: { orderBy: { createdAt: 'asc' } } },
      orderBy: { updatedAt: 'desc' },
      take: 1,
    });
    return NextResponse.json({ chats });
  }

  const chat = await prisma.chat.findUnique({
    where: { id: chatId },
    include: { messages: { orderBy: { createdAt: 'asc' } } },
  });

  if (!chat) {
    return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
  }

  return NextResponse.json({ chat });
}
