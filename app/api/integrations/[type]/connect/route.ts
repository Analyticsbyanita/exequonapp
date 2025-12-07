import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function GET(
  req: NextRequest,
  { params }: { params: { type: string } }
) {
  try {
    const cookieStore = cookies()
    const userId = cookieStore.get('exequon-user-id')?.value

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const integrationType = params.type.toUpperCase()

    // OAuth flow setup
    // In production, implement proper OAuth for each service
    // Build OAuth URLs without nested template literals
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
    const shopifyCallbackUrl = `${appUrl}/api/integrations/shopify/callback`
    const etsyCallbackUrl = `${appUrl}/api/integrations/etsy/callback`
    const shop = req.nextUrl.searchParams.get('shop')
    
    const oauthUrls: Record<string, string> = {
      EMAIL: `/api/integrations/email/oauth`,
      CALENDAR: `/api/integrations/calendar/oauth`,
      SHOPIFY: shop
        ? `https://${shop}.myshopify.com/admin/oauth/authorize?client_id=${process.env.SHOPIFY_CLIENT_ID}&scope=read_orders,read_products&redirect_uri=${encodeURIComponent(shopifyCallbackUrl)}`
        : '',
      ETSY: `https://www.etsy.com/oauth/connect?response_type=code&client_id=${process.env.ETSY_CLIENT_ID}&redirect_uri=${encodeURIComponent(etsyCallbackUrl)}&scope=transactions_r`,
    }

    const oauthUrl = oauthUrls[integrationType]
    if (!oauthUrl) {
      return NextResponse.json(
        { error: 'Integration type not supported' },
        { status: 400 }
      )
    }

    return NextResponse.redirect(oauthUrl)
  } catch (error: any) {
    console.error('Integration connect error:', error)
    return NextResponse.json(
      { error: 'Failed to initiate integration' },
      { status: 500 }
    )
  }
}




