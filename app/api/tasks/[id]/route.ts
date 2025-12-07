import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { cookies } from 'next/headers'

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const cookieStore = cookies()
    const userId = cookieStore.get('exequon-user-id')?.value

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { status, ...updates } = body

    const updateData = {
      ...updates,
      ...(status && { status }),
      ...(status === 'COMPLETED' && { completedAt: new Date() }),
    }

    const task = await prisma.task.update({
      where: {
        id: params.id,
        userId, // Ensure user owns the task
      },
      data: updateData,
    })

    return NextResponse.json({ task })
  } catch (error: any) {
    console.error('Task update error:', error)
    return NextResponse.json(
      { error: 'Failed to update task' },
      { status: 500 }
    )
  }
}




