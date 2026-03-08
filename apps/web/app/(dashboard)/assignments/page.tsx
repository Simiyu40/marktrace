import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Plus, FileText, CheckCircle, AlertTriangle, Clock } from 'lucide-react'

export default async function AssignmentsPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: assignments } = await supabase
    .from('assignments')
    .select(`
      *,
      units (id, unit_code, unit_name)
    `)
    .eq('student_id', user.id)
    .order('created_at', { ascending: false })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'in_custody':
        return <Clock className="w-4 h-4 text-blue-500" />
      case 'confirmed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'disputed':
        return <AlertTriangle className="w-4 h-4 text-maroon" />
      default:
        return <FileText className="w-4 h-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted':
        return 'bg-green-100 text-green-700'
      case 'in_custody':
        return 'bg-blue-100 text-blue-700'
      case 'confirmed':
        return 'bg-green-100 text-green-700'
      case 'disputed':
        return 'bg-maroon/10 text-maroon'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-navy">Assignments</h1>
          <p className="text-muted-foreground mt-1">
            Your evidence-secured assignment submissions
          </p>
        </div>
        <Link href="/assignments/new">
          <Button className="bg-gold text-navy hover:bg-gold-600">
            <Plus className="w-4 h-4 mr-2" />
            Scan Assignment
          </Button>
        </Link>
      </div>

      {!assignments || assignments.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">No assignments yet</h3>
            <p className="text-muted-foreground mb-4">
              Start protecting your academic submissions by scanning your first assignment.
            </p>
            <Link href="/assignments/new">
              <Button className="bg-gold text-navy hover:bg-gold-600">
                <Plus className="w-4 h-4 mr-2" />
                Scan your first assignment
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {assignments.map((assignment: any) => (
            <Link key={assignment.id} href={`/assignments/${assignment.id}`}>
              <Card className="cursor-pointer transition-shadow hover:shadow-md">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {assignment.watermarked_photo_url ? (
                        <img
                          src={assignment.watermarked_photo_url}
                          alt="Assignment"
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-6 h-6 text-muted-foreground" />
                        </div>
                      )}
                      <div>
                        <h3 className="font-semibold text-navy">
                          {assignment.units?.unit_code || 'Unknown Unit'}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {assignment.title || assignment.units?.unit_name || 'Assignment'}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(assignment.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(assignment.status)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(assignment.status)}`}>
                        {assignment.status.replace('_', ' ')}
                      </span>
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
