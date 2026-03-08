import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const serverTimestamp = new Date().toISOString()
    const nonce = crypto.randomUUID()

    return NextResponse.json({
      serverTimestamp,
      nonce,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
