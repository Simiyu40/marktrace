import { useState, useEffect } from 'react'
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native'
import { router } from 'expo-router'
import { supabase } from '@/lib/supabase'
import { LogOut, User, Settings, QrCode } from 'lucide-react-native'
import type { Tables } from '@marktrace/shared'

export default function ProfileScreen() {
  const [profile, setProfile] = useState<Tables<'profiles'> | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProfile()
  }, [])

  async function loadProfile() {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data } = await supabase
        .from('profiles')
        .select('*, universities(name, abbreviation)')
        .eq('id', user.id)
        .single()

      setProfile(data)
    } catch (error) {
      console.error('Error loading profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await supabase.auth.signOut()
            router.replace('/login')
          },
        },
      ]
    )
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
      <View className="bg-navy px-6 py-8 items-center">
        <View className="w-20 h-20 bg-gold rounded-full items-center justify-center mb-4">
          <Text className="text-navy text-2xl font-bold">
            {profile?.full_name?.charAt(0).toUpperCase() || 'S'}
          </Text>
        </View>
        <Text className="text-white text-xl font-bold">{profile?.full_name}</Text>
        <Text className="text-navy-200">{profile?.email}</Text>
        <View className="bg-gold/20 px-3 py-1 rounded-full mt-2">
          <Text className="text-gold text-sm font-medium capitalize">{profile?.role}</Text>
        </View>
      </View>

      <View className="px-6 py-4">
        <View className="bg-white rounded-xl p-4 mb-4 shadow-sm">
          <Text className="text-gray-500 text-sm mb-1">Student ID</Text>
          <Text className="text-navy font-semibold">{profile?.student_id || 'Not set'}</Text>
        </View>

        <View className="bg-white rounded-xl p-4 mb-4 shadow-sm">
          <Text className="text-gray-500 text-sm mb-1">University</Text>
          <Text className="text-navy font-semibold">
            {(profile as any)?.universities?.name || 'Not set'}
          </Text>
        </View>

        <View className="bg-white rounded-xl p-4 mb-4 shadow-sm">
          <Text className="text-gray-500 text-sm mb-1">Phone</Text>
          <Text className="text-navy font-semibold">{profile?.phone || 'Not set'}</Text>
        </View>

        <TouchableOpacity
          className="bg-white rounded-xl p-4 flex-row items-center mb-3 shadow-sm"
          onPress={() => {}}
        >
          <QrCode color="#1B2A4A" size={24} />
          <Text className="text-navy font-semibold ml-3">Show QR Code</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-white rounded-xl p-4 flex-row items-center mb-3 shadow-sm"
          onPress={() => {}}
        >
          <Settings color="#1B2A4A" size={24} />
          <Text className="text-navy font-semibold ml-3">Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-maroon rounded-xl p-4 flex-row items-center justify-center mt-4"
          onPress={handleSignOut}
        >
          <LogOut color="#fff" size={20} />
          <Text className="text-white font-semibold ml-2">Sign Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}
