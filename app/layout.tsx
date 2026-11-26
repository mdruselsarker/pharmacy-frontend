import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import StorefrontProvider from '@/components/StorefrontProvider'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PharmaEasy - Your Trusted Online Pharmacy',
  description: 'Premium healthcare products, medicines, and lab tests at best prices in Bangladesh. Order now!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StorefrontProvider>{children}</StorefrontProvider>
      </body>
    </html>
  )
}
