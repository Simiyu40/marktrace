import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { unitId, examVenue, checkinLatitude, checkinLongitude } = body

    if (!unitId || !examVenue || !checkinLatitude || !checkinLongitude) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('exam_sessions')
      .insert({
        student_id: user.id,
        unit_id: unitId,
        exam_venue: examVenue,
        checkin_latitude: checkinLatitude,
        checkin_longitude: checkinLongitude,
        checkin_time: new Date().toISOString(),
        status: 'checked_in',
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ data }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
