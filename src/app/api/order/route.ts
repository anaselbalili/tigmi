import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const payload = await request.json()
    console.log('New order received:', JSON.stringify(payload, null, 2))

    return NextResponse.json({
      success: true,
      message: 'Order received successfully.',
    })
  } catch (error) {
    console.error('Order submission failed:', error)
    return NextResponse.json(
      { success: false, message: 'Unable to process order at this time.' },
      { status: 500 }
    )
  }
}
