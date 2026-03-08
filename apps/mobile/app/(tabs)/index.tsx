import { useEffect, useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native'
import { router } from 'expo-router'
import { supabase } from '@/lib/supabase'
import { Camera, Calendar, AlertTriangle, FileText } from 'lucide-react-native'
import type { Tables } from '@marktrace/shared'

export default function HomeScreen() {
  const [profile, setProfile] = useState<Tables<'profiles'> | null>(null)
  const [stats, setStats] = useState({ assignments: 0, exams: 0, disputes: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.replace('/login')
        return
      }

      const [profileRes, assignmentsRes, examsRes, disputesRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).single(),
        supabase.from('assignments').select('id', { count: 'exact' }).eq('student_id', user.id),
        supabase.from('exam_sessions').select('id', { count: 'exact' }).eq('student_id', user.id),
        supabase.from('dispute_reports').select('id', { count: 'exact' }).eq('student_id', user.id),
      ])

      if (profileRes.data) setProfile(profileRes.data)
      setStats({
        assignments: assignmentsRes.count || 0,
        exams: examsRes.count || 0,
        disputes: disputesRes.count || 0,
      })
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <View className="flex-1 bg-cream items-center justify-center">
        <ActivityIndicator size="large" color="#1B2A4A" />
      </View>
    )
  }

  return (
    <ScrollView className="flex-1 bg-cream">
      <View className="bg-navy px-6 py-8">
        <Text className="text-white text-2xl font-bold">
          Welcome back, {profile?.full_name?.split(' ')[0] || 'Student'}
        </Text>
        <Text className="text-navy-200 mt-1">
          Your academic evidence overview
        </Text>
      </View>

      <View className="px-6 py-4">
        <View className="flex-row flex-wrap -mx-2">
          <View className="w-1/2 px-2 mb-4">
            <View className="bg-white rounded-xl p-4 shadow-sm">
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-3xl font-bold text-navy">{stats.assignments}</Text>
                  <Text className="text-gray-500 text-sm">Assignments</Text>
                </View>
                <View className="w-10 h-10 bg-gold/20 rounded-lg items-center justify-center">
                  <FileText color="#C9A84C" size={20} />
                </View>
              </View>
            </View>
          </View>

          <View className="w-1/2 px-2 mb-4">
            <View className="bg-white rounded-xl p-4 shadow-sm">
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-3xl font-bold text-navy">{stats.exams}</Text>
                  <Text className="text-gray-500 text-sm">Exams</Text>
                </View>
                <View className="w-10 h-10 bg-gold/20 rounded-lg items-center justify-center">
                  <Calendar color="#C9A84C" size={20} />
                </View>
              </View>
            </View>
          </View>
        </View>

        <Text className="text-lg font-semibold text-navy mt-4 mb-3">Quick Actions</Text>

        <TouchableOpacity
          className="bg-white rounded-xl p-4 flex-row items-center mb-3 shadow-sm"
          onPress={() => router.push('/assignments/new')}
        >
          <View className="w-12 h-12 bg-navy rounded-lg items-center justify-center mr-4">
            <Camera color="#C9A84C" size={24} />
          </View>
          <View className="flex-1">
            <Text className="text-navy font-semibold text-base">Scan Assignment</Text>
            <Text className="text-gray-500 text-sm">Capture photo evidence</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-white rounded-xl p-4 flex-row items-center mb-3 shadow-sm"
          onPress={() => router.push('/exams' as any)}
        >
          <View className="w-12 h-12 bg-navy rounded-lg items-center justify-center mr-4">
            <Calendar color="#C9A84C" size={24} />
          </View>
          <View className="flex-1">
            <Text className="text-navy font-semibold text-base">Start Exam</Text>
            <Text className="text-gray-500 text-sm">Check-in for exam</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-white rounded-xl p-4 flex-row items-center mb-3 shadow-sm"
          onPress={() => router.push('/disputes/new')}
        >
          <View className="w-12 h-12 bg-maroon rounded-lg items-center justify-center mr-4">
            <AlertTriangle color="#fff" size={24} />
          </View>
          <View className="flex-1">
            <Text className="text-navy font-semibold text-base">File Dispute</Text>
            <Text className="text-gray-500 text-sm">Generate report</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}
