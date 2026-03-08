'use client'

import { useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createClient } from '@/lib/supabase/client'
import { applyWatermark, WatermarkData } from '@/lib/watermark'
import { generateSha256Hash, dataUrlToArrayBuffer } from '@/lib/hash'
import { getCurrentPosition } from '@/lib/geolocation'
import {
  Camera,
  Upload,
  MapPin,
  Clock,
  Loader2,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'
import type { Tables } from '@marktrace/shared'

export function AssignmentScanner() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  
  const [units, setUnits] = useState<Tables<'units'>[]>([])
  const [selectedUnit, setSelectedUnit] = useState<string>('')
  const [title, setTitle] = useState('')
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [serverTimestamp, setServerTimestamp] = useState<string | null>(null)
  const [imageHash, setImageHash] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [cameraActive, setCameraActive] = useState(false)

  const loadUnits = useCallback(async () => {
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
  }, [])

  useState(() => {
    loadUnits()
  })

  const handleCapture = async () => {
    setIsLoading(true)
    setError(null)
    
    try {
      const position = await getCurrentPosition()
      setLocation({ lat: position.coords.latitude, lng: position.coords.longitude })
      
      const timestampRes = await fetch('/api/v1/timestamp', { method: 'POST' })
      const timestampData = await timestampRes.json()
      setServerTimestamp(timestampData.serverTimestamp)
      
      if (fileInputRef.current) {
        fileInputRef.current.click()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to capture data')
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !location || !serverTimestamp) return

    setIsLoading(true)
    setError(null)

    try {
      const reader = new FileReader()
      reader.onload = async (event) => {
        const dataUrl = event.target?.result as string
        const arrayBuffer = dataUrlToArrayBuffer(dataUrl)
        
        const hash = await generateSha256Hash(arrayBuffer)
        setImageHash(hash)
        
        const selectedUnitData = units.find(u => u.id === selectedUnit)
        
        const watermarkData: WatermarkData = {
          timestamp: serverTimestamp,
          latitude: location.lat,
          longitude: location.lng,
          hash: hash,
          unitCode: selectedUnitData?.unit_code,
        }
        
        const watermarkedBlob = await applyWatermark(file, watermarkData)
        const watermarkedUrl = URL.createObjectURL(watermarkedBlob)
        setCapturedImage(watermarkedUrl)
        setIsLoading(false)
      }
      reader.readAsDataURL(file)
    } catch (err) {
      setError('Failed to process image')
      setIsLoading(false)
    }
  }

  const handleSubmit = async () => {
    if (!selectedUnit || !imageHash || !location || !serverTimestamp) {
      setError('Please capture an image first')
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      const supabase = createClient()
      
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')

      let coverPhotoUrl = null
      let watermarkedPhotoUrl = null

      if (capturedImage) {
        const response = await fetch(capturedImage)
        const blob = await response.blob()
        
        const formData = new FormData()
        formData.append('file', blob, 'watermarked.jpg')
        formData.append('type', 'assignment')
        
        const uploadRes = await fetch('/api/v1/upload', {
          method: 'POST',
          body: formData,
        })
        
        const uploadData = await uploadRes.json()
        watermarkedPhotoUrl = uploadData.url
      }

      const res = await fetch('/api/v1/assignments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          unitId: selectedUnit,
          title: title || undefined,
          imageHashSha256: imageHash,
          latitude: location.lat,
          longitude: location.lng,
          watermarkedPhotoUrl,
          deviceTimestamp: new Date().toISOString(),
          serverTimestamp,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to save assignment')
      }

      setSuccess(true)
      setTimeout(() => {
        router.push('/assignments')
      }, 2000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="p-8 max-w-2xl mx-auto">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-navy mb-2">Evidence Secured!</h2>
            <p className="text-muted-foreground">
              Your assignment has been recorded with timestamp and GPS verification.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-navy mb-6">Scan Assignment</h1>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-navy mb-4">Assignment Details</h2>
            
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
                <Label htmlFor="title">Assignment Title (Optional)</Label>
                <Input
                  id="title"
                  placeholder="e.g., Assignment 1"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="pt-4 border-t">
                <Button
                  onClick={handleCapture}
                  disabled={isLoading || !selectedUnit}
                  className="w-full bg-gold text-navy hover:bg-gold-600"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Camera className="w-4 h-4 mr-2" />
                  )}
                  Capture Photo
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>

              {location && (
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 mr-2 text-gold" />
                  GPS: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                </div>
              )}

              {serverTimestamp && (
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="w-4 h-4 mr-2 text-gold" />
                  Time: {new Date(serverTimestamp).toLocaleString()}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-navy mb-4">Captured Evidence</h2>
            
            {capturedImage ? (
              <div className="space-y-4">
                <div className="relative aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={capturedImage}
                    alt="Captured assignment"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {imageHash && (
                  <div className="text-xs text-muted-foreground break-all">
                    SHA-256: {imageHash.substring(0, 32)}...
                  </div>
                )}
              </div>
            ) : (
              <div className="aspect-[4/3] bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <Upload className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Capture a photo of your assignment</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 rounded-lg flex items-center text-red-600">
          <AlertCircle className="w-5 h-5 mr-2" />
          {error}
        </div>
      )}

      <div className="mt-6 flex justify-end gap-4">
        <Button variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={!capturedImage || isSubmitting}
          className="bg-navy hover:bg-navy-600"
        >
          {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
          Submit Evidence
        </Button>
      </div>
    </div>
  )
}
