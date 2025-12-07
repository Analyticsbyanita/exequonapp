import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { cookies } from 'next/headers'

export async function GET(req: NextRequest) {
  try {
    const cookieStore = cookies()
    const userId = cookieStore.get('exequon-user-id')?.value

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const communications = await prisma.communication.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    })

    return NextResponse.json({ communications })
  } catch (error: any) {
    console.error('Communications fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch communications' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const cookieStore = cookies()
    const userId = cookieStore.get('exequon-user-id')?.value

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { type, subject, content, source } = body

    // Process with AI
    const { generateTaskFromCommunication } = await import('@/lib/ai')
    const aiResult = await generateTaskFromCommunication(content, type.toLowerCase())

    // Create communication
    const communication = await prisma.communication.create({
      data: {
        type: type.toUpperCase(),
        subject,
        content,
        summary: aiResult.summary,
        source,
        userId,
      },
    })

    // Create tasks from AI analysis
    if (aiResult.tasks && aiResult.tasks.length > 0) {
      await Promise.all(
        aiResult.tasks.map((task: any) =>
          prisma.task.create({
            data: {
              title: task.title,
              description: task.description,
              priority: task.priority || 'MEDIUM',
              dueDate: task.dueDate ? new Date(task.dueDate) : null,
              userId,
              communicationId: communication.id,
            },
          })
        )
      )
    }

    return NextResponse.json({
      communication,
      tasksCreated: aiResult.tasks?.length || 0,
      responseDraft: aiResult.responseDraft,
    })
  } catch (error: any) {
    console.error('Communication processing error:', error)
    return NextResponse.json(
      { error: 'Failed to process communication' },
      { status: 500 }
    )
  }
}







