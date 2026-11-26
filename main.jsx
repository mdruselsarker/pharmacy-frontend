import './app/globals.css'
import Main from './app/page'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'PharmaEasy - Your Trusted Online Pharmacy',
  description: 'Premium healthcare products, medicines, and lab tests at best prices in Bangladesh.',
}

export default function RootComponent() {
  return <Main />
}
