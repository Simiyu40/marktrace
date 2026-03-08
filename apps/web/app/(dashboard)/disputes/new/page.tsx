'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { createClient } from '@/lib/supabase/client'
import { Loader2, AlertTriangle, FileText } from 'lucide-react'
import type { Tables } from '@marktrace/shared'

function DisputeFormContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const assignmentId = searchParams.get('assignment')

  const [units, setUnits] = useState<Tables<'units'>[]>([])
  const [assignments, setAssignments] = useState<any[]>([])
  const [selectedUnit, setSelectedUnit] = useState('')
  const [selectedAssignment, setSelectedAssignment] = useState(assignmentId || '')
  const [description, setDescription] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    setIsLoading(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data: profile } = await supabase
      .from('profiles')
      .select('university_id')
      .eq('id', user.id)
      .single()

    if (profile?.university_id) {
      const [unitsRes, assignmentsRes] = await Promise.all([
        supabase.from('units').select('*').eq('university_id', profile.university_id),
        supabase.from('assignments').select('*, units(*)').eq('student_id', user.id),
      ])
      setUnits(unitsRes.data || [])
      setAssignments(assignmentsRes.data || [])
    }
    setIsLoading(false)
  }

  async function handleSubmit() {
    if (!selectedUnit || !description) {
      return
    }

    setIsSubmitting(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const unit = units.find(u => u.id === selectedUnit)

    const { error } = await supabase.from('dispute_reports').insert({
      student_id: user.id,
      assignment_id: selectedAssignment || null,
      unit_code: unit?.unit_code || '',
      description,
      status: 'submitted',
    })

    setIsSubmitting(false)

    if (error) {
      console.error(error)
    } else {
      router.push('/disputes')
    }
  }

  if (isLoading) {
    return <div className="p-8 text-center">Loading...</div>
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-navy mb-6">File Dispute Report</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-navy flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-maroon" />
            Dispute Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label htmlFor="unit">Unit</Label>
              <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                <SelectTrigger>
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent>
                  {units.map((unit) => (
                    <SelectItem key={unit.id} value={unit.id}>
                      {unit.unit_code} - {unit.unit_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="assignment">Related Assignment (Optional)</Label>
              <Select value={selectedAssignment} onValueChange={setSelectedAssignment}>
                <SelectTrigger>
                  <SelectValue placeholder="Select assignment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">None</SelectItem>
                  {assignments.map((a) => (
                    <SelectItem key={a.id} value={a.id}>
                      {a.units?.unit_code} - {a.title || 'Assignment'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe the issue with your marks..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
              />
            </div>

            <div className="flex gap-4 pt-4">
              <Button variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!selectedUnit || !description || isSubmitting}
                className="bg-maroon hover:bg-maroon-600"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Submit Dispute
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function NewDisputePage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <DisputeFormContent />
    </Suspense>
  )
}
