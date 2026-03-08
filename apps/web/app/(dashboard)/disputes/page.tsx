import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Plus, AlertTriangle, FileText, Clock } from 'lucide-react'

export default async function DisputesPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: disputes } = await supabase
    .from('dispute_reports')
    .select('*')
    .eq('student_id', user.id)
    .order('created_at', { ascending: false })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'bg-gray-100 text-gray-700'
      case 'submitted':
        return 'bg-blue-100 text-blue-700'
      case 'under_review':
        return 'bg-yellow-100 text-yellow-700'
      case 'resolved':
        return 'bg-green-100 text-green-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-navy">Dispute Reports</h1>
          <p className="text-muted-foreground mt-1">
            File and track your academic disputes
          </p>
        </div>
        <Link href="/disputes/new">
          <Button className="bg-maroon hover:bg-maroon-600">
            <Plus className="w-4 h-4 mr-2" />
            New Dispute
          </Button>
        </Link>
      </div>

      {!disputes || disputes.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <AlertTriangle className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">No disputes filed</h3>
            <p className="text-muted-foreground mb-4">
              If you have a missing mark issue, generate a formal dispute report with your evidence.
            </p>
            <Link href="/disputes/new">
              <Button className="bg-maroon hover:bg-maroon-600">
                <Plus className="w-4 h-4 mr-2" />
                File your first dispute
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {disputes.map((dispute) => (
            <Card key={dispute.id} className="cursor-pointer transition-shadow hover:shadow-md">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-maroon/10 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-maroon" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy">{dispute.unit_code}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {dispute.description || 'No description'}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(dispute.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(dispute.status)}`}>
                    {dispute.status.replace('_', ' ')}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
