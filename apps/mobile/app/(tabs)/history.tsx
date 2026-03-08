import { useState, useEffect } from 'react'
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native'
import { router } from 'expo-router'
import { supabase } from '@/lib/supabase'
import { FileText, Calendar } from 'lucide-react-native'

export default function HistoryScreen() {
  const [assignments, setAssignments] = useState<any[]>([])
  const [examSessions, setExamSessions] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'assignments' | 'exams'>('assignments')

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const [assignmentsRes, examsRes] = await Promise.all([
        supabase.from('assignments').select('*, units(*)').eq('student_id', user.id).order('created_at', { ascending: false }),
        supabase.from('exam_sessions').select('*, units(*)').eq('student_id', user.id).order('created_at', { ascending: false }),
      ])

      setAssignments(assignmentsRes.data || [])
      setExamSessions(examsRes.data || [])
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
    <View className="flex-1 bg-cream">
      <View className="bg-navy px-6 py-4">
        <Text className="text-xl font-bold text-white">History</Text>
      </View>

      <View className="flex-row border-b bg-white">
        <TouchableOpacity
          className={`flex-1 py-3 items-center ${activeTab === 'assignments' ? 'border-b-2 border-gold' : ''}`}
          onPress={() => setActiveTab('assignments')}
        >
          <Text className={activeTab === 'assignments' ? 'text-navy font-semibold' : 'text-gray-500'}>
            Assignments
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`flex-1 py-3 items-center ${activeTab === 'exams' ? 'border-b-2 border-gold' : ''}`}
          onPress={() => setActiveTab('exams')}
        >
          <Text className={activeTab === 'exams' ? 'text-navy font-semibold' : 'text-gray-500'}>
            Exams
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 p-4">
        {activeTab === 'assignments' ? (
          assignments.length === 0 ? (
            <View className="items-center py-12">
              <FileText color="#64748B" size={48} />
              <Text className="text-gray-500 mt-4">No assignments yet</Text>
            </View>
          ) : (
            assignments.map((item) => (
              <TouchableOpacity
                key={item.id}
                className="bg-white rounded-lg p-4 mb-3 flex-row items-center"
                onPress={() => router.push(`/assignments/${item.id}`)}
              >
                {item.watermarked_photo_url ? (
                  <View className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden">
                    <View className="w-full h-full bg-navy items-center justify-center">
                      <FileText color="#C9A84C" size={20} />
                    </View>
                  </View>
                ) : (
                  <View className="w-12 h-12 bg-navy rounded-lg items-center justify-center">
                    <FileText color="#C9A84C" size={20} />
                  </View>
                )}
                <View className="ml-3 flex-1">
                  <Text className="font-semibold text-navy">{item.units?.unit_code}</Text>
                  <Text className="text-sm text-gray-500">{item.title || 'Assignment'}</Text>
                </View>
                <View className={`px-2 py-1 rounded-full ${item.status === 'submitted' ? 'bg-green-100' : 'bg-blue-100'}`}>
                  <Text className={`text-xs font-medium ${item.status === 'submitted' ? 'text-green-700' : 'text-blue-700'}`}>
                    {item.status}
                  </Text>
                </View>
              </TouchableOpacity>
            ))
          )
        ) : (
          examSessions.length === 0 ? (
            <View className="items-center py-12">
              <Calendar color="#64748B" size={48} />
              <Text className="text-gray-500 mt-4">No exam sessions yet</Text>
            </View>
          ) : (
            examSessions.map((item) => (
              <View
                key={item.id}
                className="bg-white rounded-lg p-4 mb-3 flex-row items-center"
              >
                <View className="w-12 h-12 bg-navy rounded-lg items-center justify-center">
                  <Calendar color="#C9A84C" size={20} />
                </View>
                <View className="ml-3 flex-1">
                  <Text className="font-semibold text-navy">{item.units?.unit_code}</Text>
                  <Text className="text-sm text-gray-500">{item.exam_venue}</Text>
                </View>
                <View className={`px-2 py-1 rounded-full ${
                  item.status === 'checked_in' ? 'bg-blue-100' :
                  item.status === 'checked_out' ? 'bg-yellow-100' : 'bg-green-100'
                }`}>
                  <Text className={`text-xs font-medium ${
                    item.status === 'checked_in' ? 'text-blue-700' :
                    item.status === 'checked_out' ? 'text-yellow-700' : 'text-green-700'
                  }`}>
                    {item.status.replace('_', ' ')}
                  </Text>
                </View>
              </View>
            ))
          )
        )}
      </ScrollView>
    </View>
  )
}
