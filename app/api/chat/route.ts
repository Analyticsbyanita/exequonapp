import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import OpenAI from 'openai'
import { prisma } from '@/lib/prisma'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

export async function POST(req: NextRequest) {
  try {
    const cookieStore = cookies()
    const userId = cookieStore.get('exequon-user-id')?.value

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { message } = body

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // Get user context for better assistance
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        organization: true,
        department: true,
      },
    })

    // Get recent tasks and KPIs for context
    const recentTasks = await prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 5,
    })

    const kpis = await prisma.kPI.findMany({
      where: { userId },
      take: 3,
    })

    // Build context for the AI
    const userContext = `
User Information:
- Name: ${user?.name || 'User'}
- Role: ${user?.role || 'Unknown'}
- User Type: ${user?.userType || 'Unknown'}
${user?.organization ? `- Organization: ${user.organization.name}` : ''}
${user?.department ? `- Department: ${user.department.name}` : ''}

Recent Tasks (${recentTasks.length}):
${recentTasks.map(t => `- ${t.title} (${t.status})`).join('\n')}

Active KPIs (${kpis.length}):
${kpis.map(k => `- ${k.name}: ${k.current}/${k.target} ${k.unit || ''}`).join('\n')}
`

    // Create AI prompt with context
    const systemPrompt = `You are Donna, an AI executive assistant helping users with productivity, task management, and business operations.

You can help with:
- Task management and prioritization
- Understanding productivity metrics
- Workflow optimization
- Communication management
- KPI tracking and insights
- General productivity questions

User Context:
${userContext}

Be concise, helpful, and action-oriented. Provide specific, actionable advice when possible.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message },
      ],
      temperature: 0.7,
      max_tokens: 500,
    })

    const response = completion.choices[0]?.message?.content || 'I apologize, but I couldn\'t generate a response.'

    return NextResponse.json({ response })
  } catch (error: any) {
    console.error('Chat API error:', error)
    
    // Fallback response if AI fails
    return NextResponse.json({
      response: 'I apologize, but I\'m having trouble processing your request right now. Please try again in a moment.',
    })
  }
}

