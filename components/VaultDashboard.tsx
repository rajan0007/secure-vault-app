'use client'

import { useState } from 'react'
import { useVault } from '@/context/VaultContext'
import SecretList from './SecretList'
import SecretForm from './SecretForm'

interface VaultDashboardProps {
  onLock: () => void
}

export default function VaultDashboard({ onLock }: VaultDashboardProps) {
  const { secrets, error, clearError } = useVault()
  const [showForm, setShowForm] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredSecrets = secrets.filter((secret) => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      secret.name.toLowerCase().includes(query) ||
      secret.username.toLowerCase().includes(query) ||
      secret.notes?.toLowerCase().includes(query)
    )
  })

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-8 animate-fadeIn">
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent flex items-center gap-2">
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
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            Secure Vault
          </h1>
          <button
            onClick={onLock}
            className="px-5 py-2.5 bg-bg-tertiary border border-border rounded-lg text-text-primary text-sm font-medium cursor-pointer transition-all hover:bg-bg-secondary hover:border-primary flex items-center gap-2"
          >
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
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            Lock Vault
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
          <div className="relative flex-1 max-w-full sm:max-w-md">
            <input
              type="text"
              placeholder="Search secrets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-10 bg-bg-tertiary border border-border rounded-lg text-text-primary text-sm transition-all focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(99,102,241,0.1)] placeholder:text-text-muted"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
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
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </span>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-lg text-white text-sm font-semibold cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(99,102,241,0.3)] whitespace-nowrap flex items-center gap-2"
          >
            {showForm ? (
              <>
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
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                Cancel
              </>
            ) : (
              <>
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
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Add Secret
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="px-6 py-4 bg-danger/10 border border-danger rounded-lg text-danger mb-6 flex justify-between items-center">
          {error}
          <button
            onClick={clearError}
            className="bg-transparent border-none text-danger cursor-pointer p-0 w-6 h-6 flex items-center justify-center hover:opacity-70"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      )}

      {showForm && (
        <div className="mb-8">
          <SecretForm onClose={() => setShowForm(false)} />
        </div>
      )}

      <div className="flex gap-4 mb-4 text-text-muted text-sm">
        <span>
          {secrets.length} secret{secrets.length !== 1 ? 's' : ''}
        </span>
        {searchQuery && (
          <span>
            {filteredSecrets.length} result{filteredSecrets.length !== 1 ? 's' : ''} found
          </span>
        )}
      </div>

      <SecretList secrets={filteredSecrets} />
    </div>
  )
}

