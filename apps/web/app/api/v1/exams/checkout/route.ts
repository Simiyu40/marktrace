import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isWithinRadius } from '@/lib/geolocation'

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { sessionId, bookletSerialNumber, checkoutLatitude, checkoutLongitude } = body

    if (!sessionId || !bookletSerialNumber || !checkoutLatitude || !checkoutLongitude) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const { data: session, error: fetchError } = await supabase
      .from('exam_sessions')
      .select('*')
      .eq('id', sessionId)
      .eq('student_id', user.id)
      .single()

    if (fetchError || !session) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 })
    }

    if (session.status !== 'checked_in') {
      return NextResponse.json({ error: 'Invalid session status' }, { status: 400 })
    }

    const isNearVenue = isWithinRadius(
      session.checkin_latitude,
      session.checkin_longitude,
      checkoutLatitude,
      checkoutLongitude,
      500
    )

    if (!isNearVenue) {
      return NextResponse.json(
        { error: 'Checkout location is too far from checkin location' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('exam_sessions')
      .update({
        booklet_serial_number: bookletSerialNumber,
        checkout_latitude: checkoutLatitude,
        checkout_longitude: checkoutLongitude,
        checkout_time: new Date().toISOString(),
        status: 'checked_out',
      })
      .eq('id', sessionId)
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ data })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
