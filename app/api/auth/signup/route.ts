import { NextRequest, NextResponse } from 'next/server'
import { createUser } from '@/lib/auth'
import { UserRole, UserType } from '@prisma/client'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, password, name, userType, role, organizationName } = body

    if (!email || !password || !name || !userType || !role) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const { getUserByEmail } = await import('@/lib/auth')
    const existingUser = await getUserByEmail(email)
    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      )
    }

    const user = await createUser({
      email,
      password,
      name,
      role: role as UserRole,
      userType: userType as UserType,
      organizationName,
    })

    // Create session (simplified - in production, use proper session management)
    const response = NextResponse.json({ success: true, user: { id: user.id, email: user.email } })
    
    // Set session cookie (simplified)
    response.cookies.set('exequon-user-id', user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return response
  } catch (error: any) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to create account' },
      { status: 500 }
    )
  }
}







