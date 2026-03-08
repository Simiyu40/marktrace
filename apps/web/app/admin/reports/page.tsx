import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Sidebar } from '@/components/layout/sidebar'
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react'

export default async function AdminReportsPage() {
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

  const { data: disputes } = await supabase
    .from('dispute_reports')
    .select('*, profiles(full_name, email)')
    .order('created_at', { ascending: false })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'under_review':
        return <Clock className="w-4 h-4 text-yellow-500" />
      default:
        return <AlertTriangle className="w-4 h-4 text-red-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved':
        return 'bg-green-100 text-green-700'
      case 'under_review':
        return 'bg-yellow-100 text-yellow-700'
      default:
        return 'bg-red-100 text-red-700'
    }
  }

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
            <h1 className="text-3xl font-bold text-navy">Dispute Reports</h1>
            <p className="text-muted-foreground mt-1">
              Review and resolve student disputes
            </p>
          </div>

          <div className="grid gap-4">
            {disputes && disputes.length > 0 ? (
              disputes.map((dispute: any) => (
                <Card key={dispute.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-maroon/10 rounded-lg flex items-center justify-center">
                          <AlertTriangle className="w-6 h-6 text-maroon" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-navy">{dispute.unit_code}</h3>
                          <p className="text-sm text-muted-foreground">
                            {dispute.profiles?.full_name} ({dispute.profiles?.email})
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(dispute.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        {getStatusIcon(dispute.status)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(dispute.status)}`}>
                          {dispute.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                    {dispute.description && (
                      <p className="mt-3 text-sm text-muted-foreground">
                        {dispute.description}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <AlertTriangle className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-navy mb-2">No disputes yet</h3>
                  <p className="text-muted-foreground">
                    Disputes filed by students will appear here.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
