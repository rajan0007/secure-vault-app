'use client'

import { useState } from 'react'
import { Secret } from '@/lib/vault'
import { useVault } from '@/context/VaultContext'
import { copyToClipboard } from '@/lib/utils'
import ConfirmModal from './ConfirmModal'

interface SecretCardProps {
  secret: Secret
}

export default function SecretCard({ secret }: SecretCardProps) {
  const { deleteSecret } = useVault()
  const [showPassword, setShowPassword] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const handleCopy = async (text: string, field: string) => {
    try {
      await copyToClipboard(text)
      setCopied(field)
      setTimeout(() => setCopied(null), 2000)
    } catch (err) {
      console.error('Failed to copy to clipboard:', err)
    }
  }

  const handleDeleteClick = () => {
    setShowDeleteModal(true)
  }

  const handleDeleteConfirm = async () => {
    try {
      await deleteSecret(secret.id)
      setShowDeleteModal(false)
    } catch (err) {
      setShowDeleteModal(false)
    }
  }

  const handleDeleteCancel = () => {
    setShowDeleteModal(false)
  }

  return (
    <div className="bg-bg-secondary border border-border rounded-xl p-6 transition-all hover:border-primary hover:shadow-[0_4px_12px_rgba(99,102,241,0.1)] hover:-translate-y-0.5">
      <div className="flex justify-between items-center mb-5 pb-4 border-b border-border">
        <h3 className="text-xl font-semibold text-text-primary m-0">{secret.name}</h3>
        <button
          onClick={handleDeleteClick}
          className="bg-transparent border-none cursor-pointer p-1.5 rounded transition-all opacity-70 hover:opacity-100 hover:bg-danger/10 text-danger"
          title="Delete"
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
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-text-muted uppercase tracking-wider">
            Username
          </label>
          <div className="flex items-center gap-2 bg-bg-tertiary px-4 py-3 rounded-md border border-border">
            <span className="flex-1 text-text-primary font-mono text-sm break-all">
              {secret.username}
            </span>
            <button
              onClick={() => handleCopy(secret.username, 'username')}
              className="bg-transparent border-none cursor-pointer p-1 rounded transition-all opacity-70 hover:opacity-100 hover:bg-primary/10 flex items-center justify-center min-w-[32px] h-8"
              title="Copy username"
            >
              {copied === 'username' ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-success"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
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
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-text-muted uppercase tracking-wider">
            Password
          </label>
          <div className="flex items-center gap-2 bg-bg-tertiary px-4 py-3 rounded-md border border-border">
            <span className="flex-1 text-text-primary font-mono text-sm break-all">
              {showPassword ? secret.password : '••••••••'}
            </span>
            <div className="flex gap-1">
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="bg-transparent border-none cursor-pointer p-1 rounded transition-all opacity-70 hover:opacity-100 hover:bg-primary/10 flex items-center justify-center min-w-[32px] h-8"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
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
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                ) : (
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
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                    />
                  </svg>
                )}
              </button>
              <button
                onClick={() => handleCopy(secret.password, 'password')}
                className="bg-transparent border-none cursor-pointer p-1 rounded transition-all opacity-70 hover:opacity-100 hover:bg-primary/10 flex items-center justify-center min-w-[32px] h-8"
                title="Copy password"
              >
                {copied === 'password' ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-success"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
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
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {secret.notes && (
          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-text-muted uppercase tracking-wider">
              Notes
            </label>
            <div className="flex items-center gap-2 bg-bg-tertiary px-4 py-3 rounded-md border border-border">
              <span className="flex-1 text-text-primary font-mono text-sm break-all">
                {secret.notes}
              </span>
              <button
                onClick={() => handleCopy(secret.notes || '', 'notes')}
                className="bg-transparent border-none cursor-pointer p-1 rounded transition-all opacity-70 hover:opacity-100 hover:bg-primary/10 flex items-center justify-center min-w-[32px] h-8"
                title="Copy notes"
              >
                {copied === 'notes' ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-success"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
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
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Secret"
        message={`Are you sure you want to delete "${secret.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        variant="danger"
      />
    </div>
  )
}

