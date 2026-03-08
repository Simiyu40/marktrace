import { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, Alert, ActivityIndicator, ScrollView, TextInput } from 'react-native'
import { router } from 'expo-router'
import * as Location from 'expo-location'
import { supabase } from '@/lib/supabase'
import type { Tables } from '@marktrace/shared'

export default function ExamsScreen() {
  const [units, setUnits] = useState<Tables<'units'>[]>([])
  const [selectedUnit, setSelectedUnit] = useState<Tables<'units'> | null>(null)
  const [examVenue, setExamVenue] = useState('')
  const [activeSession, setActiveSession] = useState<any>(null)
  const [bookletNumber, setBookletNumber] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const [profileRes, activeSessionRes] = await Promise.all([
        supabase.from('profiles').select('university_id').eq('id', user.id).single(),
        supabase.from('exam_sessions').select('*, units(*)').eq('student_id', user.id).eq('status', 'checked_in').single(),
      ])

      if (profileRes.data?.university_id) {
        const { data } = await supabase.from('units').select('*').eq('university_id', profileRes.data.university_id)
        setUnits(data || [])
      }

      if (activeSessionRes.data) {
        setActiveSession(activeSessionRes.data)
      }
    } finally {
      setIsLoading(false)
    }
  }

  async function handleCheckin() {
    if (!selectedUnit || !examVenue.trim()) {
      Alert.alert('Error', 'Please select a unit and enter the venue')
      return
    }

    setIsLoading(true)
    try {
      const { status } = await Location.requestForegroundPermissionsAsync()
      if (status !== 'granted') {
        throw new Error('Location permission required')
      }

      const location = await Location.getCurrentPositionAsync({})

      const { data, error } = await supabase.from('exam_sessions').insert({
        student_id: (await supabase.auth.getUser()).data.user!.id,
        unit_id: selectedUnit.id,
        exam_venue: examVenue,
        checkin_latitude: location.coords.latitude,
        checkin_longitude: location.coords.longitude,
        status: 'checked_in',
      }).select('*, units(*)').single()

      if (error) throw error

      setActiveSession(data)
      Alert.alert('Success', 'Checked in! Remember to check out after the exam.')
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Check-in failed')
    } finally {
      setIsLoading(false)
    }
  }

  async function handleCheckout() {
    if (!activeSession || !bookletNumber.trim()) {
      Alert.alert('Error', 'Please enter your booklet serial number')
      return
    }

    setIsLoading(true)
    try {
      const location = await Location.getCurrentPositionAsync({})

      const { error } = await supabase.from('exam_sessions').update({
        booklet_serial_number: bookletNumber,
        checkout_latitude: location.coords.latitude,
        checkout_longitude: location.coords.longitude,
        checkout_time: new Date().toISOString(),
        status: 'checked_out',
      }).eq('id', activeSession.id)

      if (error) throw error

      setActiveSession(null)
      setBookletNumber('')
      Alert.alert('Success', 'Checked out! Your exam attendance is recorded.')
      loadData()
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Checkout failed')
    } finally {
      setIsLoading(false)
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
    <ScrollView className="flex-1 bg-cream p-6">
      <Text className="text-xl font-bold text-navy mb-4">
        {activeSession ? 'Active Exam Session' : 'Check In for Exam'}
      </Text>

      {activeSession ? (
        <View className="bg-white rounded-xl p-4 mb-4">
          <Text className="text-lg font-semibold text-navy">
            {activeSession.units?.unit_code} - {activeSession.units?.unit_name}
          </Text>
          <Text className="text-gray-500 mb-4">{activeSession.exam_venue}</Text>

          <Text className="text-navy font-medium mb-2">Booklet Serial Number</Text>
          <TextInput
            className="bg-cream border border-gray-300 rounded-lg px-4 py-3 text-navy mb-4"
            placeholder="e.g., BK-12345"
            value={bookletNumber}
            onChangeText={setBookletNumber}
          />

          <TouchableOpacity
            className="bg-maroon rounded-lg py-4 items-center"
            onPress={handleCheckout}
          >
            <Text className="text-white font-semibold text-lg">Check Out</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <Text className="text-navy font-medium mb-2">Select Unit</Text>
          <ScrollView className="mb-4 max-h-40">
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

          <Text className="text-navy font-medium mb-2">Exam Venue</Text>
          <TextInput
            className="bg-white border border-gray-300 rounded-lg px-4 py-3 text-navy mb-4"
            placeholder="e.g., 8-4-4 Building, Room 302"
            value={examVenue}
            onChangeText={setExamVenue}
          />

          <TouchableOpacity
            className="bg-navy rounded-lg py-4 items-center"
            onPress={handleCheckin}
          >
            <Text className="text-white font-semibold text-lg">Check In</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  )
}
