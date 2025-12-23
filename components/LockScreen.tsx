'use client'

import { useState, useEffect, FormEvent } from 'react'
import { useVault } from '@/context/VaultContext'
import { vaultExists } from '@/lib/vault'

interface LockScreenProps {
  onUnlock: () => void
}

export default function LockScreen({ onUnlock }: LockScreenProps) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [exists, setExists] = useState(false)
  const { unlockVault } = useVault()

  useEffect(() => {
    setExists(vaultExists())
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await unlockVault(password)
      setPassword('')
      onUnlock()
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Invalid password'
      setError(errorMsg)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-[420px] animate-fadeIn">
      <div className="bg-bg-secondary rounded-2xl p-10 shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-border">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent flex items-center justify-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 text-primary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            Secure Vault
          </h1>
          <p className="text-text-secondary text-sm">
            {exists
              ? 'Enter your master password to unlock'
              : 'Create a master password to get started'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-sm font-medium text-text-secondary">
              Master Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="px-4 py-3.5 bg-bg-tertiary border border-border rounded-lg text-text-primary text-base transition-all focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(99,102,241,0.1)] disabled:opacity-60 disabled:cursor-not-allowed placeholder:text-text-muted"
              placeholder="Enter master password"
              required
              autoFocus
              disabled={isLoading}
            />
          </div>

          {error && (
            <div className="px-4 py-3 bg-danger/10 border border-danger rounded-lg text-danger text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="px-6 py-3.5 bg-gradient-to-r from-primary to-primary-dark rounded-lg text-white text-base font-semibold cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(99,102,241,0.3)] active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
            disabled={isLoading || !password}
          >
            {isLoading ? 'Unlocking...' : exists ? 'Unlock Vault' : 'Create Vault'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs text-text-muted my-1 flex items-center justify-center gap-1.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            Your master password is never stored
          </p>
          <p className="text-xs text-text-muted my-1">All data is encrypted using Web Crypto API</p>
        </div>
      </div>
    </div>
  )
}

