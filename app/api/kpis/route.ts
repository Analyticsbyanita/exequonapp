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

    const kpis = await prisma.kPI.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ kpis })
  } catch (error: any) {
    console.error('KPIs fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch KPIs' },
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
    const { name, description, target, unit, period } = body

    const kpi = await prisma.kPI.create({
      data: {
        name,
        description,
        target: Number.parseFloat(target),
        unit,
        period: period || 'weekly',
        userId,
      },
    })

    return NextResponse.json({ kpi })
  } catch (error: any) {
    console.error('KPI creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create KPI' },
      { status: 500 }
    )
  }
}




