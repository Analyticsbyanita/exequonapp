import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

export async function generateTaskFromCommunication(
  communicationContent: string,
  communicationType: 'email' | 'meeting' | 'document'
): Promise<{
  tasks: Array<{ title: string; description: string; priority: string; dueDate?: string }>
  summary: string
  responseDraft?: string
}> {
  try {
    const prompt = `Analyze the following ${communicationType} and extract:
1. Actionable tasks (title, description, priority: LOW/MEDIUM/HIGH/URGENT, and suggested due date if applicable)
2. A concise summary
3. A response draft if this is an email that needs a reply

${communicationType.toUpperCase()}:
${communicationContent}

Return a JSON object with this structure:
{
  "tasks": [{"title": "...", "description": "...", "priority": "...", "dueDate": "YYYY-MM-DD or null"}],
  "summary": "...",
  "responseDraft": "..." (only if this is an email needing a reply)
}`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'You are an AI executive assistant. Extract actionable tasks and insights from communications. Always return valid JSON.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
    })

    const content = completion.choices[0]?.message?.content
    if (!content) throw new Error('No response from AI')

    // Parse JSON response
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('Invalid JSON response')

    return JSON.parse(jsonMatch[0])
  } catch (error) {
    console.error('AI task generation error:', error)
    // Fallback response
    return {
      tasks: [
        {
          title: 'Review communication',
          description: communicationContent.substring(0, 200),
          priority: 'MEDIUM',
        },
      ],
      summary: communicationContent.substring(0, 500),
    }
  }
}

export async function generateMeetingSummary(
  transcript: string
): Promise<{
  summary: string
  actionItems: Array<{ title: string; assignee?: string; dueDate?: string }>
  talkingPoints: Array<string>
  followUpEmail?: string
}> {
  try {
    const prompt = `Analyze this meeting transcript and provide:
1. A comprehensive summary
2. Action items with assignees and due dates if mentioned
3. Key talking points discussed
4. A follow-up email draft

TRANSCRIPT:
${transcript}

Return JSON:
{
  "summary": "...",
  "actionItems": [{"title": "...", "assignee": "... or null", "dueDate": "YYYY-MM-DD or null"}],
  "talkingPoints": ["...", "..."],
  "followUpEmail": "..."
}`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'You are an AI executive assistant specializing in meeting analysis. Return valid JSON.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
    })

    const content = completion.choices[0]?.message?.content
    if (!content) throw new Error('No response from AI')

    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('Invalid JSON response')

    return JSON.parse(jsonMatch[0])
  } catch (error) {
    console.error('AI meeting summary error:', error)
    return {
      summary: transcript.substring(0, 500),
      actionItems: [],
      talkingPoints: [],
    }
  }
}

export async function generateProductivityInsights(
  tasks: any[],
  communications: any[],
  metrics: any[]
): Promise<string> {
  try {
    const prompt = `Analyze this productivity data and provide insights:

Tasks: ${JSON.stringify(tasks.slice(0, 20))}
Communications: ${JSON.stringify(communications.slice(0, 10))}
Metrics: ${JSON.stringify(metrics.slice(0, 10))}

Provide actionable insights and recommendations in a concise format.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'You are an AI productivity analyst. Provide concise, actionable insights.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
    })

    return completion.choices[0]?.message?.content || 'No insights available'
  } catch (error) {
    console.error('AI insights error:', error)
    return 'Unable to generate insights at this time.'
  }
}







