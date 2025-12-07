import { NextRequest, NextResponse } from 'next/server'
import { getUserByEmail, verifyPassword } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    const user = await getUserByEmail(email)
    if (!user || !user.passwordHash) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const isValid = await verifyPassword(password, user.passwordHash)
    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Check trial status
    const { checkTrialStatus } = await import('@/lib/auth')
    const hasAccess = await checkTrialStatus(user.id)

    if (!hasAccess) {
      return NextResponse.json(
        { error: 'Trial expired. Please subscribe to continue.' },
        { status: 403 }
      )
    }

    // Create session
    const response = NextResponse.json({ 
      success: true, 
      user: { 
        id: user.id, 
        email: user.email,
        name: user.name,
        role: user.role,
        userType: user.userType,
      } 
    })
    
    response.cookies.set('exequon-user-id', user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return response
  } catch (error: any) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to login' },
      { status: 500 }
    )
  }
}







