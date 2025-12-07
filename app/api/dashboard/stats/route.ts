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

    // Get task stats
    const tasks = await prisma.task.findMany({
      where: { userId },
    })

    const taskStats = {
      total: tasks.length,
      pending: tasks.filter(t => t.status === 'PENDING').length,
      completed: tasks.filter(t => t.status === 'COMPLETED').length,
      overdue: tasks.filter(t => t.status === 'OVERDUE').length,
    }

    // Get communication stats
    const communications = await prisma.communication.findMany({
      where: { userId },
    })

    const commStats = {
      unread: communications.length, // Simplified
      total: communications.length,
    }

    // Calculate productivity metrics
    const completionRate = taskStats.total > 0 
      ? (taskStats.completed / taskStats.total) * 100 
      : 0

    return NextResponse.json({
      tasks: taskStats,
      communications: commStats,
      metrics: {
        productivity: 85, // Placeholder
        completionRate: Math.round(completionRate),
      },
    })
  } catch (error: any) {
    console.error('Stats error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}







