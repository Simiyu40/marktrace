import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!profile || (profile.role !== 'class_rep' && profile.role !== 'admin')) {
      return NextResponse.json({ error: 'Forbidden: Class Rep role required' }, { status: 403 })
    }

    const body = await request.json()
    const { unitId, batchLocation, latitude, longitude } = body

    if (!unitId) {
      return NextResponse.json({ error: 'Unit ID is required' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('batch_scans')
      .insert({
        class_rep_id: user.id,
        unit_id: unitId,
        batch_location: batchLocation,
        latitude,
        longitude,
        scan_timestamp: new Date().toISOString(),
        status: 'in_progress',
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

export async function GET(request: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data, error } = await supabase
      .from('batch_scans')
      .select(`
        *,
        units (id, unit_code, unit_name)
      `)
      .eq('class_rep_id', user.id)
      .order('created_at', { ascending: false })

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
