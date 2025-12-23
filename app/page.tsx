'use client'

import { useEffect, useState } from 'react'
import LockScreen from '@/components/LockScreen'
import VaultDashboard from '@/components/VaultDashboard'
import { VaultProvider } from '@/context/VaultContext'

export default function Home() {
  const [isLocked, setIsLocked] = useState(true)

  useEffect(() => {
    // Auto-lock on page refresh
    setIsLocked(true)
  }, [])

  const handleUnlock = () => {
    setIsLocked(false)
  }

  const handleLock = () => {
    setIsLocked(true)
  }

  return (
    <VaultProvider>
      <main className="min-h-screen flex items-center justify-center p-4">
        {isLocked ? (
          <LockScreen onUnlock={handleUnlock} />
        ) : (
          <VaultDashboard onLock={handleLock} />
        )}
      </main>
    </VaultProvider>
  )
}

