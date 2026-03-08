import { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, Alert, ActivityIndicator, Image, Platform } from 'react-native'
import { router } from 'expo-router'
import * as ImagePicker from 'expo-image-picker'
import * as Location from 'expo-location'
import { supabase } from '@/lib/supabase'
import { generateSha256Hash } from '@/lib/hash'
import { applyWatermark } from '@/lib/watermark'
import type { Tables } from '@marktrace/shared'

export default function ScanScreen() {
  const [units, setUnits] = useState<Tables<'units'>[]>([])
  const [selectedUnit, setSelectedUnit] = useState<Tables<'units'> | null>(null)
  const [image, setImage] = useState<string | null>(null)
  const [location, setLocation] = useState<Location.LocationObject | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    loadUnits()
    requestPermissions()
  }, [])

  async function loadUnits() {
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

  async function requestPermissions() {
    const { status: locationStatus } = await Location.requestForegroundPermissionsAsync()
    if (locationStatus === 'granted') {
      const loc = await Location.getCurrentPositionAsync({})
      setLocation(loc)
    }

    const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync()
    if (cameraStatus !== 'granted') {
      Alert.alert('Permission required', 'Camera permission is needed to scan assignments.')
    }
  }

  async function pickImage() {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    })

    if (!result.canceled && result.assets[0]) {
      setImage(result.assets[0].uri)
    }
  }

  async function handleSubmit() {
    if (!image || !selectedUnit || !location) {
      Alert.alert('Error', 'Please select a unit and capture an image')
      return
    }

    setIsSubmitting(true)
    try {
      const hash = await generateSha256Hash(image)
      const watermarkedUri = await applyWatermark(image, {
        timestamp: new Date().toISOString(),
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        hash,
        unitCode: selectedUnit.unit_code,
      })

      const response = await fetch(watermarkedUri)
      const blob = await response.blob()
      
      const fileName = `${Date.now()}.jpg`
      const filePath = `assignments/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('evidence')
        .upload(filePath, blob, {
          contentType: 'image/jpeg',
        })

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('evidence')
        .getPublicUrl(filePath)

      const { error } = await supabase.from('assignments').insert({
        student_id: (await supabase.auth.getUser()).data.user!.id,
        unit_id: selectedUnit.id,
        image_hash_sha256: hash,
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        watermarked_photo_url: publicUrl,
        status: 'submitted',
      })

      if (error) throw error

      Alert.alert('Success', 'Assignment evidence has been recorded!', [
        { text: 'OK', onPress: () => router.back() },
      ])
    } catch (error) {
      Alert.alert('Error', 'Failed to submit assignment')
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <View className="flex-1 bg-cream items-center justify-center">
        <ActivityIndicator size="large" color="#1B2A4A" />
      </View>
    )
  }

  return (
    <View className="flex-1 bg-cream p-6">
      <Text className="text-xl font-bold text-navy mb-4">Select Unit</Text>
      
      <ScrollView className="mb-4">
        {units.map((unit) => (
          <TouchableOpacity
            key={unit.id}
            className={`p-4 rounded-lg mb-2 ${
              selectedUnit?.id === unit.id ? 'bg-navy' : 'bg-white'
            }`}
            onPress={() => setSelectedUnit(unit)}
          >
            <Text className={selectedUnit?.id === unit.id ? 'text-white' : 'text-navy'}>
              {unit.unit_code} - {unit.unit_name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {location && (
        <View className="bg-white p-3 rounded-lg mb-4">
          <Text className="text-sm text-gray-500">GPS Location Captured</Text>
          <Text className="text-navy">
            {location.coords.latitude.toFixed(6)}, {location.coords.longitude.toFixed(6)}
          </Text>
        </View>
      )}

      {image && (
        <Image source={{ uri: image }} className="w-full h-48 rounded-lg mb-4" resizeMode="cover" />
      )}

      <TouchableOpacity
        className="bg-gold rounded-lg py-4 items-center mb-4"
        onPress={pickImage}
      >
        <Text className="text-navy font-semibold text-lg">Capture Photo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        className={`rounded-lg py-4 items-center ${
          image && selectedUnit ? 'bg-navy' : 'bg-gray-300'
        }`}
        onPress={handleSubmit}
        disabled={!image || !selectedUnit || isSubmitting}
      >
        {isSubmitting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white font-semibold text-lg">Submit Evidence</Text>
        )}
      </TouchableOpacity>
    </View>
  )
}

import { ScrollView } from 'react-native'
