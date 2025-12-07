import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16',
})

export async function GET(req: NextRequest) {
  try {
    const cookieStore = cookies()
    const userId = cookieStore.get('exequon-user-id')?.value

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get plan from query params
    const searchParams = req.nextUrl.searchParams
    const plan = searchParams.get('plan') || 'solo'

    const priceIds: Record<string, string> = {
      solo: process.env.STRIPE_PRICE_ID_SOLO || '',
      smb: process.env.STRIPE_PRICE_ID_SMB || '',
    }

    const priceId = priceIds[plan]
    if (!priceId) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
    }

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard/billing?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard/billing?canceled=true`,
      client_reference_id: userId,
      metadata: {
        userId,
      },
    })

    return NextResponse.redirect(session.url || '/dashboard/billing')
  } catch (error: any) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}







