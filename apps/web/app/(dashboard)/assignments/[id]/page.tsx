import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft, MapPin, Clock, FileText, Shield, AlertTriangle } from 'lucide-react'
import { formatCoordinates, formatDateTime } from '@marktrace/shared'

export default async function AssignmentDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: assignment } = await supabase
    .from('assignments')
    .select(`
      *,
      units (id, unit_code, unit_name, lecturer_name),
      profiles!assignments_student_id_fkey (id, full_name, email, student_id),
      custody_logs (
        id,
        action,
        notes,
        timestamp,
        from_user:profiles!custody_logs_from_user_id_fkey (id, full_name),
        to_user:profiles!custody_logs_to_user_id_fkey (id, full_name)
      )
    `)
    .eq('id', params.id)
    .single()

  if (!assignment) {
    notFound()
  }

  const isOwner = assignment.student_id === user.id

  if (!isOwner) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role !== 'admin' && profile?.role !== 'class_rep') {
      notFound()
    }
  }

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <Link
        href="/assignments"
        className="inline-flex items-center text-muted-foreground hover:text-navy mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Assignments
      </Link>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-navy">
                  {assignment.units?.unit_code} - {assignment.units?.unit_name}
                </CardTitle>
                <p className="text-muted-foreground mt-1">
                  {assignment.title || 'Assignment Submission'}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                {assignment.is_locked && (
                  <span className="inline-flex items-center bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                    <Shield className="w-3 h-3 mr-1" />
                    Locked
                  </span>
                )}
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  assignment.status === 'disputed' ? 'bg-maroon/10 text-maroon' : 'bg-green-100 text-green-700'
                }`}>
                  {assignment.status.replace('_', ' ')}
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {assignment.watermarked_photo_url && (
              <div className="relative rounded-lg overflow-hidden mb-6">
                <img
                  src={assignment.watermarked_photo_url}
                  alt="Assignment evidence"
                  className="w-full max-h-96 object-contain bg-gray-100"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gold" />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium text-navy">
                    {assignment.latitude && assignment.longitude
                      ? formatCoordinates(assignment.latitude, assignment.longitude)
                      : 'Not recorded'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-gold" />
                <div>
                  <p className="text-sm text-muted-foreground">Timestamp</p>
                  <p className="font-medium text-navy">
                    {formatDateTime(assignment.server_timestamp)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">SHA-256 Hash</p>
              <p className="text-xs font-mono break-all text-navy">
                {assignment.image_hash_sha256}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-navy">Student Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-medium text-navy">{assignment.profiles?.full_name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Student ID</p>
                <p className="font-medium text-navy">{assignment.profiles?.student_id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium text-navy">{assignment.profiles?.email}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-navy">Unit Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Unit Code</p>
                <p className="font-medium text-navy">{assignment.units?.unit_code}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Unit Name</p>
                <p className="font-medium text-navy">{assignment.units?.unit_name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Lecturer</p>
                <p className="font-medium text-navy">{assignment.units?.lecturer_name || 'N/A'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {assignment.custody_logs && assignment.custody_logs.length > 0 && (
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg text-navy">Custody Chain</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assignment.custody_logs.map((log: any, index: number) => (
                  <div
                    key={log.id}
                    className="flex items-start space-x-4 pb-4 border-b last:border-0 last:pb-0"
                  >
                    <div className="w-8 h-8 bg-navy rounded-full flex items-center justify-center text-gold font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-navy">
                        {(log as any).from_user?.full_name} → {(log as any).to_user?.full_name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {log.action.replace(/_/g, ' ')}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatDateTime(log.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="lg:col-span-2 flex justify-end gap-4">
          <Link href={`/disputes/new?assignment=${assignment.id}`}>
            <Button variant="outline">
              <AlertTriangle className="w-4 h-4 mr-2" />
              File Dispute
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
