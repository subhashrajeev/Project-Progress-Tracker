import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Project Progress Tracker',
  description: 'Track interior project progress with clients',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
