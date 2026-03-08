import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'MarkTrace - Your Academic Insurance Policy',
  description: 'A student-controlled digital ledger that creates undeniable, timestamped, and geo-tagged proof of assignment submission and exam attendance.',
  keywords: ['academic', 'evidence', 'submission tracking', 'Kenya universities', 'missing marks'],
  authors: [{ name: 'MarkTrace Team' }],
  openGraph: {
    title: 'MarkTrace - Your Academic Insurance Policy',
    description: 'Never lose a mark again. Create undeniable proof of your academic submissions.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
