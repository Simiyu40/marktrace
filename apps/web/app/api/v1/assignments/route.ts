import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const unitId = searchParams.get('unit_id')
    const status = searchParams.get('status')
    const limit = parseInt(searchParams.get('limit') || '50')
    const offset = parseInt(searchParams.get('offset') || '0')

    let query = supabase
      .from('assignments')
      .select(`
        *,
        units (id, unit_code, unit_name, lecturer_name),
        custody_logs (*)
      `)
      .eq('student_id', user.id)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (unitId) {
      query = query.eq('unit_id', unitId)
    }

    if (status) {
      query = query.eq('status', status)
    }

    const { data, error, count } = await query

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ data, count })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { unitId, title, coverPhotoUrl, watermarkedPhotoUrl, imageHashSha256, latitude, longitude, locationName, deviceTimestamp, watermarkMetadata } = body

    if (!unitId || !imageHashSha256) {
      return NextResponse.json(
        { error: 'Missing required fields: unitId, imageHashSha256' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('assignments')
      .insert({
        student_id: user.id,
        unit_id: unitId,
        title,
        cover_photo_url: coverPhotoUrl,
        watermarked_photo_url: watermarkedPhotoUrl,
        image_hash_sha256: imageHashSha256,
        latitude,
        longitude,
        location_name: locationName,
        device_timestamp: deviceTimestamp,
        watermark_metadata: watermarkMetadata,
        server_timestamp: new Date().toISOString(),
        status: 'submitted',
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
