'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'
import { Secret } from '@/lib/vault'
import { loadSecrets, saveSecrets } from '@/lib/vault'

interface VaultContextType {
  secrets: Secret[]
  masterPassword: string | null
  isLoading: boolean
  error: string | null
  unlockVault: (password: string) => Promise<void>
  lockVault: () => void
  addSecret: (secret: Omit<Secret, 'id'>) => Promise<void>
  deleteSecret: (id: string) => Promise<void>
  updateSecret: (id: string, secret: Partial<Secret>) => Promise<void>
  clearError: () => void
}

const VaultContext = createContext<VaultContextType | undefined>(undefined)

export function VaultProvider({ children }: { children: React.ReactNode }) {
  const [secrets, setSecrets] = useState<Secret[]>([])
  const [masterPassword, setMasterPassword] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const unlockVault = useCallback(async (password: string) => {
    setIsLoading(true)
    setError(null)
    
    try {
      const loadedSecrets = await loadSecrets(password)
      setSecrets(loadedSecrets)
      setMasterPassword(password)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to unlock vault'
      setError(errorMessage)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  const lockVault = useCallback(() => {
    setSecrets([])
    setMasterPassword(null)
    setError(null)
  }, [])

  const saveSecretsToStorage = useCallback(
    async (updatedSecrets: Secret[]) => {
      if (!masterPassword) {
        throw new Error('Vault is locked')
      }
      await saveSecrets(updatedSecrets, masterPassword)
      setSecrets(updatedSecrets)
    },
    [masterPassword]
  )

  const addSecret = useCallback(
    async (secret: Omit<Secret, 'id'>) => {
      const newSecret: Secret = {
        ...secret,
        id: crypto.randomUUID(),
      }
      const updatedSecrets = [...secrets, newSecret]
      await saveSecretsToStorage(updatedSecrets)
    },
    [secrets, saveSecretsToStorage]
  )

  const deleteSecret = useCallback(
    async (id: string) => {
      const updatedSecrets = secrets.filter((s) => s.id !== id)
      await saveSecretsToStorage(updatedSecrets)
    },
    [secrets, saveSecretsToStorage]
  )

  const updateSecret = useCallback(
    async (id: string, updates: Partial<Secret>) => {
      const updatedSecrets = secrets.map((s) =>
        s.id === id ? { ...s, ...updates } : s
      )
      await saveSecretsToStorage(updatedSecrets)
    },
    [secrets, saveSecretsToStorage]
  )

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return (
    <VaultContext.Provider
      value={{
        secrets,
        masterPassword,
        isLoading,
        error,
        unlockVault,
        lockVault,
        addSecret,
        deleteSecret,
        updateSecret,
        clearError,
      }}
    >
      {children}
    </VaultContext.Provider>
  )
}

export function useVault() {
  const context = useContext(VaultContext)
  if (context === undefined) {
    throw new Error('useVault must be used within a VaultProvider')
  }
  return context
}

