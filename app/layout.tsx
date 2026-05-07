import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Symptom Photo Timeline — Track Visual Health Symptoms',
  description: 'Create visual timelines of skin conditions, injuries, or other symptoms using photo uploads with notes. Share with doctors or track privately.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8a47f525-963a-4bb3-bab8-6b43e4602768"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
