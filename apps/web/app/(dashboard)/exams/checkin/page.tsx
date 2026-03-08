'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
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
import { createClient } from '@/lib/supabase/client'
import { getCurrentPosition } from '@/lib/geolocation'
import { MapPin, Clock, Loader2, CheckCircle } from 'lucide-react'
import type { Tables } from '@marktrace/shared'

export default function ExamCheckinPage() {
  const router = useRouter()
  const [units, setUnits] = useState<Tables<'units'>[]>([])
  const [selectedUnit, setSelectedUnit] = useState('')
  const [examVenue, setExamVenue] = useState('')
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadUnits()
  }, [])

  const loadUnits = async () => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data: profile } = await supabase
      .from('profiles')
      .select('university_id')
      .eq('id', user.id)
      .single()

    if (profile?.university_id) {
      const { data } = await supabase
        .from('units')
        .select('*')
        .eq('university_id', profile.university_id)
      setUnits(data || [])
    }
  }

  const handleCheckin = async () => {
    if (!selectedUnit || !examVenue) {
      setError('Please select a unit and enter the exam venue')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const position = await getCurrentPosition()
      setLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      })

      const res = await fetch('/api/v1/exams/checkin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          unitId: selectedUnit,
          examVenue,
          checkinLatitude: position.coords.latitude,
          checkinLongitude: position.coords.longitude,
        }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Check-in failed')

      setSessionId(data.data.id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Check-in failed')
    } finally {
      setIsLoading(false)
    }
  }

  if (sessionId) {
    return (
      <div className="p-6 max-w-xl mx-auto">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-navy mb-2">Checked In!</h2>
            <p className="text-muted-foreground mb-4">
              Your exam attendance has been logged. Remember to check out after the exam.
            </p>
            <Button
              onClick={() => router.push(`/exams/${sessionId}`)}
              className="bg-navy hover:bg-navy-600"
            >
              View Session
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-navy mb-6">Exam Check-in</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-navy">Start Exam Session</CardTitle>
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
              <Label htmlFor="venue">Exam Venue</Label>
              <Input
                id="venue"
                placeholder="e.g., 8-4-4 Building, Room 302"
                value={examVenue}
                onChange={(e) => setExamVenue(e.target.value)}
              />
            </div>

            {location && (
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 mr-2 text-gold" />
                  GPS: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                </div>
              </div>
            )}

            {error && (
              <div className="p-3 bg-red-50 rounded-lg text-sm text-red-600">
                {error}
              </div>
            )}

            <Button
              onClick={handleCheckin}
              disabled={isLoading}
              className="w-full bg-navy hover:bg-navy-600"
            >
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Check In
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              Your GPS location will be recorded as proof of exam attendance.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
