import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent } from '@/components/ui/card'
import { Sidebar } from '@/components/layout/sidebar'
import { TrendingUp, Users, FileText, AlertTriangle } from 'lucide-react'

export default async function AdminAnalyticsPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (!profile || profile.role !== 'admin') {
    redirect('/dashboard')
  }

  const [usersCount, assignmentsCount, disputesCount, examCount] = await Promise.all([
    supabase.from('profiles').select('id', { count: 'exact' }),
    supabase.from('assignments').select('id', { count: 'exact' }),
    supabase.from('dispute_reports').select('id', { count: 'exact' }),
    supabase.from('exam_sessions').select('id', { count: 'exact' }),
  ])

  return (
    <div className="flex h-screen bg-cream">
      <Sidebar
        role="admin"
        userName="Admin"
        userEmail={user.email}
      />
      <main className="flex-1 overflow-auto">
        <div className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-navy">Analytics</h1>
            <p className="text-muted-foreground mt-1">
              System statistics and trends
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-navy">{usersCount.count || 0}</p>
                    <p className="text-sm text-muted-foreground">Total Users</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-navy">{assignmentsCount.count || 0}</p>
                    <p className="text-sm text-muted-foreground">Assignments</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-navy">{examCount.count || 0}</p>
                    <p className="text-sm text-muted-foreground">Exam Sessions</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-maroon rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-navy">{disputesCount.count || 0}</p>
                    <p className="text-sm text-muted-foreground">Disputes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="p-12 text-center">
              <TrendingUp className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-navy mb-2">Analytics Dashboard</h3>
              <p className="text-muted-foreground">
                Detailed analytics and charts coming soon.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
