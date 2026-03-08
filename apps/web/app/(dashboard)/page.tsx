import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import {
  FileText,
  Calendar,
  AlertTriangle,
  TrendingUp,
  Camera,
  Clock,
  CheckCircle,
} from 'lucide-react'

async function getDashboardStats(userId: string) {
  const supabase = createClient()

  const [assignmentsResult, examsResult, disputesResult] = await Promise.all([
    supabase.from('assignments').select('id', { count: 'exact' }).eq('student_id', userId),
    supabase.from('exam_sessions').select('id', { count: 'exact' }).eq('student_id', userId),
    supabase.from('dispute_reports').select('id', { count: 'exact' }).eq('student_id', userId),
  ])

  return {
    totalAssignments: assignmentsResult.count || 0,
    totalExams: examsResult.count || 0,
    totalDisputes: disputesResult.count || 0,
  }
}

async function getRecentActivity(userId: string) {
  const supabase = createClient()

  const [assignments, exams] = await Promise.all([
    supabase
      .from('assignments')
      .select('id, title, status, created_at, units(unit_code, unit_name)')
      .eq('student_id', userId)
      .order('created_at', { ascending: false })
      .limit(5),
    supabase
      .from('exam_sessions')
      .select('id, exam_venue, status, created_at, units(unit_code, unit_name)')
      .eq('student_id', userId)
      .order('created_at', { ascending: false })
      .limit(5),
  ])

  return { assignments: assignments.data || [], exams: exams.data || [] }
}

export default async function DashboardPage() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const [stats, activity] = await Promise.all([
    getDashboardStats(user.id),
    getRecentActivity(user.id),
  ])

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back! Here's your academic evidence overview.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Assignments
            </CardTitle>
            <FileText className="h-5 w-5 text-gold" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-navy">{stats.totalAssignments}</div>
            <p className="text-xs text-muted-foreground">Evidence secured</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Exam Sessions
            </CardTitle>
            <Calendar className="h-5 w-5 text-gold" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-navy">{stats.totalExams}</div>
            <p className="text-xs text-muted-foreground">Attendance logged</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Disputes Filed
            </CardTitle>
            <AlertTriangle className="h-5 w-5 text-maroon" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-navy">{stats.totalDisputes}</div>
            <p className="text-xs text-muted-foreground">Reports generated</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Units
            </CardTitle>
            <TrendingUp className="h-5 w-5 text-gold" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-navy">-</div>
            <p className="text-xs text-muted-foreground">This semester</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-navy mb-4">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Link href="/assignments/new">
            <Card className="cursor-pointer transition-shadow hover:shadow-md">
              <CardContent className="flex items-center p-6">
                <div className="h-12 w-12 rounded-lg bg-navy flex items-center justify-center mr-4">
                  <Camera className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy">Scan Assignment</h3>
                  <p className="text-sm text-muted-foreground">Capture evidence</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/exams/checkin">
            <Card className="cursor-pointer transition-shadow hover:shadow-md">
              <CardContent className="flex items-center p-6">
                <div className="h-12 w-12 rounded-lg bg-navy flex items-center justify-center mr-4">
                  <Clock className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy">Start Exam</h3>
                  <p className="text-sm text-muted-foreground">Check-in for exam</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/disputes/new">
            <Card className="cursor-pointer transition-shadow hover:shadow-md">
              <CardContent className="flex items-center p-6">
                <div className="h-12 w-12 rounded-lg bg-maroon flex items-center justify-center mr-4">
                  <AlertTriangle className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy">File Dispute</h3>
                  <p className="text-sm text-muted-foreground">Generate report</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-navy">Recent Assignments</CardTitle>
            <CardDescription>Your latest evidence captures</CardDescription>
          </CardHeader>
          <CardContent>
            {activity.assignments.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">No assignments yet</p>
                <Link href="/assignments/new">
                  <Button className="mt-4 bg-gold text-navy hover:bg-gold-600">
                    Scan your first assignment
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {activity.assignments.map((assignment: any) => (
                  <div
                    key={assignment.id}
                    className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                      <div>
                        <p className="font-medium text-navy">
                          {assignment.units?.unit_code || 'Unknown Unit'}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {assignment.title || 'Assignment'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                        {assignment.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-navy">Recent Exam Sessions</CardTitle>
            <CardDescription>Your latest exam attendance logs</CardDescription>
          </CardHeader>
          <CardContent>
            {activity.exams.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">No exam sessions yet</p>
                <Link href="/exams/checkin">
                  <Button className="mt-4 bg-gold text-navy hover:bg-gold-600">
                    Start your first exam check-in
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {activity.exams.map((exam: any) => (
                  <div
                    key={exam.id}
                    className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                      <div>
                        <p className="font-medium text-navy">
                          {exam.units?.unit_code || 'Unknown Unit'}
                        </p>
                        <p className="text-sm text-muted-foreground">{exam.exam_venue}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">
                        {exam.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
