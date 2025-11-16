import type { Metadata } from 'next'
import './globals.css'
import { AppProviders } from '@/components/app-providers'
import { AppLayout } from '@/components/app-layout'
import React from 'react'

export const metadata: Metadata = {
  title: 'Dark Pool - Privacy-Preserving DEX on Solana',
  description: 'Trade on Solana with complete privacy using Arcium MPC. Protect yourself from MEV and front-running.',
}

const links: { label: string; path: string }[] = [
  { label: 'Home', path: '/' },
  { label: 'Trade', path: '/trade' },
  { label: 'Analytics', path: '/analytics' },
  { label: 'Account', path: '/account' },
]

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased`}>
        <AppProviders>
          <AppLayout links={links}>{children}</AppLayout>
        </AppProviders>
      </body>
    </html>
  )
}

declare global {
  interface BigInt {
    toJSON(): string
  }
}

BigInt.prototype.toJSON = function () {
  return this.toString()
}
