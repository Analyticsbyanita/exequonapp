import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { cookies } from 'next/headers'
import OpenAI from 'openai'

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
    const { title, topic, type, isVideo } = body

    // Generate presentation content with AI
    const prompt = `Create a ${type} about: ${topic}

Title: ${title}

Generate a structured ${type} with:
1. An outline with main sections
2. Key points for each section
3. Suggested visuals or data points
4. A compelling conclusion

Return as JSON with this structure:
{
  "slides": [
    {"title": "...", "content": "...", "notes": "..."}
  ],
  "summary": "..."
}`

    interface Slide {
      title: string
      content: string
      notes?: string
    }
    
    interface PresentationContent {
      slides: Slide[]
      summary: string
    }
    
    let content: PresentationContent = { slides: [], summary: '' }
    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: 'You are an expert presentation designer. Create compelling, professional presentations. Always return valid JSON.',
          },
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
      })

      const responseContent = completion.choices[0]?.message?.content
      if (responseContent) {
        const jsonMatch = /\{[\s\S]*\}/.exec(responseContent)
        if (jsonMatch) {
          content = JSON.parse(jsonMatch[0]) as PresentationContent
        }
      }
    } catch (error) {
      console.error('AI generation error:', error)
      // Fallback content
      content = {
        slides: [
          { title: 'Introduction', content: topic, notes: '' },
        ],
        summary: topic,
      }
    }

    const presentation = await prisma.presentation.create({
      data: {
        title,
        content: content as any,
        isVideo: isVideo || false,
        userId,
      },
    })

    return NextResponse.json({ presentation })
  } catch (error: any) {
    console.error('Presentation creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create presentation' },
      { status: 500 }
    )
  }
}
