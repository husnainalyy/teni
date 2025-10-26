import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DrReport Dental AI - Convert Voice Consultations into Clinical Notes',
  description: 'AI-powered dental platform that transforms voice recordings into structured clinical notes, referral letters, and treatment plans. Save time, improve accuracy, and stay compliant.',
  keywords: 'dental AI, voice to notes, clinical documentation, dental SaaS, practice management',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
