import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { QrCode, Users, FileText, ArrowLeft } from 'lucide-react'

export default async function ClassRepPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  const isClassRep = profile?.role === 'class_rep' || profile?.role === 'admin'

  const { data: batchScans } = await supabase
    .from('batch_scans')
    .select(`
      *,
      units (id, unit_code, unit_name)
    `)
    .eq('class_rep_id', user.id)
    .order('created_at', { ascending: false })
    .limit(10)

  if (!isClassRep) {
    return (
      <div className="p-6 lg:p-8">
        <Card>
          <CardContent className="p-12 text-center">
            <Users className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">Class Rep Access Required</h3>
            <p className="text-muted-foreground">
              You need to be assigned as a Class Rep to access this feature.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-navy">Class Rep Mode</h1>
          <p className="text-muted-foreground mt-1">
            Batch scan student assignments and manage custody
          </p>
        </div>
        <Link href="/class-rep/scan">
          <Button className="bg-gold text-navy hover:bg-gold-600">
            <QrCode className="w-4 h-4 mr-2" />
            Start Batch Scan
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center">
                <FileText className="w-6 w-6 text-gold" />
              </div>
              <div>
                <p className="text-2xl font-bold text-navy">
                  {batchScans?.reduce((acc: number, b: any) => acc + (b.total_papers || 0), 0) || 0}
                </p>
                <p className="text-sm text-muted-foreground">Total Papers Scanned</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center">
                <Users className="w-6 w-6 text-gold" />
              </div>
              <div>
                <p className="text-2xl font-bold text-navy">{batchScans?.length || 0}</p>
                <p className="text-sm text-muted-foreground">Batch Scans</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-navy">Recent Batch Scans</CardTitle>
        </CardHeader>
        <CardContent>
          {!batchScans || batchScans.length === 0 ? (
            <div className="text-center py-8">
              <QrCode className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
              <p className="text-muted-foreground">No batch scans yet</p>
              <Link href="/class-rep/scan">
                <Button className="mt-4 bg-gold text-navy hover:bg-gold-600">
                  Start your first batch scan
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {batchScans.map((batch: any) => (
                <div
                  key={batch.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-navy">
                      {batch.units?.unit_code} - {batch.units?.unit_name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {batch.total_papers || 0} papers • {new Date(batch.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    batch.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {batch.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
