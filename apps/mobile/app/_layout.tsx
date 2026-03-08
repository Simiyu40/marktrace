import { Stack } from 'expo-router'

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen 
        name="assignments/[id]" 
        options={{ 
          title: 'Assignment Details',
          headerStyle: { backgroundColor: '#1B2A4A' },
          headerTintColor: '#fff',
        }} 
      />
      <Stack.Screen 
        name="assignments/new" 
        options={{ 
          title: 'Scan Assignment',
          headerStyle: { backgroundColor: '#1B2A4A' },
          headerTintColor: '#fff',
        }} 
      />
      <Stack.Screen 
        name="class-rep/batch-scan" 
        options={{ 
          title: 'Batch Scan',
          headerStyle: { backgroundColor: '#1B2A4A' },
          headerTintColor: '#fff',
        }} 
      />
      <Stack.Screen 
        name="disputes/new" 
        options={{ 
          title: 'File Dispute',
          headerStyle: { backgroundColor: '#1B2A4A' },
          headerTintColor: '#fff',
        }} 
      />
    </Stack>
  )
}
