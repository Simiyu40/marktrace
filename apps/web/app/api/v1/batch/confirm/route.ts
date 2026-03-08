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
    const { batchScanId, studentQrData } = body

    if (!batchScanId || !studentQrData) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const { studentId, assignmentId } = studentQrData

    const { data: assignment, error: assignmentError } = await supabase
      .from('assignments')
      .select('*')
      .eq('id', assignmentId)
      .eq('student_id', studentId)
      .single()

    if (assignmentError || !assignment) {
      return NextResponse.json({ error: 'Assignment not found' }, { status: 404 })
    }

    const { error: updateError } = await supabase
      .from('assignments')
      .update({ status: 'in_custody' })
      .eq('id', assignmentId)

    if (updateError) {
      return NextResponse.json({ error: updateError.message }, { status: 400 })
    }

    const { error: logError } = await supabase
      .from('custody_logs')
      .insert({
        assignment_id: assignmentId,
        batch_scan_id: batchScanId,
        from_user_id: studentId,
        to_user_id: user.id,
        action: 'submitted_to_rep',
        timestamp: new Date().toISOString(),
      })

    if (logError) {
      return NextResponse.json({ error: logError.message }, { status: 400 })
    }

    const { error: notifError } = await supabase
      .from('notifications')
      .insert({
        user_id: studentId,
        title: 'Assignment Received',
        body: `Your assignment is now in custody of Class Rep`,
        type: 'custody_transfer',
        metadata: { assignment_id: assignmentId, batch_scan_id: batchScanId },
      })

    if (notifError) {
      console.error('Failed to create notification:', notifError)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
