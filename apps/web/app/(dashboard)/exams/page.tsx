import { createClient } from '@/lib/supabase/server'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Plus, Calendar, Clock, CheckCircle, MapPin } from 'lucide-react'

export default async function ExamsPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: sessions } = await supabase
    .from('exam_sessions')
    .select(`
      *,
      units (id, unit_code, unit_name)
    `)
    .eq('student_id', user.id)
    .order('created_at', { ascending: false })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'checked_in':
        return 'bg-blue-100 text-blue-700'
      case 'checked_out':
        return 'bg-yellow-100 text-yellow-700'
      case 'completed':
        return 'bg-green-100 text-green-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-navy">Exam Sessions</h1>
          <p className="text-muted-foreground mt-1">
            Your GPS-verified exam attendance records
          </p>
        </div>
        <Link href="/exams/checkin">
          <Button className="bg-gold text-navy hover:bg-gold-600">
            <Plus className="w-4 h-4 mr-2" />
            Start Exam
          </Button>
        </Link>
      </div>

      {!sessions || sessions.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Calendar className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">No exam sessions yet</h3>
            <p className="text-muted-foreground mb-4">
              Check in for your next exam to create an attendance alibi.
            </p>
            <Link href="/exams/checkin">
              <Button className="bg-gold text-navy hover:bg-gold-600">
                <Plus className="w-4 h-4 mr-2" />
                Start your first exam check-in
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {sessions.map((session: any) => (
            <Link key={session.id} href={`/exams/${session.id}`}>
              <Card className="cursor-pointer transition-shadow hover:shadow-md">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-gold" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy">
                          {session.units?.unit_code || 'Unknown Unit'}
                        </h3>
                        <p className="text-sm text-muted-foreground">{session.exam_venue}</p>
                        <div className="flex items-center text-xs text-muted-foreground mt-1">
                          <MapPin className="w-3 h-3 mr-1" />
                          {session.checkin_latitude.toFixed(4)}, {session.checkin_longitude.toFixed(4)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(session.status)}`}>
                        {session.status.replace('_', ' ')}
                      </span>
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(session.checkin_time).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
