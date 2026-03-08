export interface WatermarkData {
  timestamp: string
  latitude: number
  longitude: number
  hash: string
  unitCode?: string
}

export async function applyWatermark(
  imageFile: File | Blob,
  data: WatermarkData
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')

    if (!ctx) {
      reject(new Error('Could not get canvas context'))
      return
    }

    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height

      ctx.drawImage(img, 0, 0)

      const padding = 20
      const lineHeight = 28
      const boxWidth = 400
      const lines = [
        `MARKTRACE VERIFIED`,
        `Time: ${new Date(data.timestamp).toLocaleString('en-KE')}`,
        `GPS: ${data.latitude.toFixed(6)}, ${data.longitude.toFixed(6)}`,
        `Hash: ${data.hash.substring(0, 16)}...`,
      ]

      if (data.unitCode) {
        lines.push(`Unit: ${data.unitCode}`)
      }

      const boxHeight = lines.length * lineHeight + padding * 2

      ctx.fillStyle = 'rgba(27, 42, 74, 0.85)'
      ctx.fillRect(padding, canvas.height - boxHeight - padding, boxWidth, boxHeight)

      ctx.font = 'bold 14px Inter, system-ui, sans-serif'
      ctx.fillStyle = '#C9A84C'
      ctx.fillText(lines[0], padding * 2, canvas.height - boxHeight - padding + lineHeight)

      ctx.font = '12px Inter, system-ui, sans-serif'
      ctx.fillStyle = '#FFFFFF'
      lines.slice(1).forEach((line, index) => {
        ctx.fillText(line, padding * 2, canvas.height - boxHeight - padding + lineHeight * (index + 2))
      })

      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob)
          } else {
            reject(new Error('Could not create blob'))
          }
        },
        'image/jpeg',
        0.9
      )
    }

    img.onerror = () => reject(new Error('Could not load image'))
    img.src = URL.createObjectURL(imageFile)
  })
}
