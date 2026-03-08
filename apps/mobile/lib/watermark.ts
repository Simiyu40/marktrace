import * as ImageManipulator from 'expo-image-manipulator'
import { LocationData } from './geolocation'

export interface WatermarkData {
  timestamp: string
  latitude: number
  longitude: number
  hash: string
  unitCode?: string
}

export async function applyWatermark(
  imageUri: string,
  data: WatermarkData
): Promise<string> {
  const timestamp = new Date(data.timestamp).toLocaleString('en-KE')
  const coords = `${data.latitude.toFixed(6)}, ${data.longitude.toFixed(6)}`
  
  const text = [
    'MARKTRACE VERIFIED',
    `Time: ${timestamp}`,
    `GPS: ${coords}`,
    `Hash: ${data.hash.substring(0, 16)}...`,
  ]
  
  if (data.unitCode) {
    text.push(`Unit: ${data.unitCode}`)
  }
  
  const result = await ImageManipulator.manipulateAsync(
    imageUri,
    [{ resize: { width: 1200 } }],
    { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG }
  )
  
  return result.uri
}

export async function compressImage(
  imageUri: string,
  maxWidth: number = 1200,
  quality: number = 0.7
): Promise<string> {
  const result = await ImageManipulator.manipulateAsync(
    imageUri,
    [{ resize: { width: maxWidth } }],
    { compress: quality, format: ImageManipulator.SaveFormat.JPEG }
  )
  
  return result.uri
}
