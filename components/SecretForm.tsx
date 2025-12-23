'use client'

import { useState, FormEvent } from 'react'
import { useVault } from '@/context/VaultContext'
import { generatePassword } from '@/lib/crypto'
import { copyToClipboard } from '@/lib/utils'

interface SecretFormProps {
  onClose: () => void
}

export default function SecretForm({ onClose }: SecretFormProps) {
  const { addSecret } = useVault()
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [notes, setNotes] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState('')

  const handleGeneratePassword = () => {
    setIsGenerating(true)
    setTimeout(() => {
      const generated = generatePassword(16, true, true)
      setPassword(generated)
      setIsGenerating(false)
    }, 100)
  }

  const handleCopyPassword = async () => {
    if (password) {
      await copyToClipboard(password)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim() || !username.trim() || !password.trim()) {
      setError('Name, username, and password are required')
      return
    }

    try {
      await addSecret({
        name: name.trim(),
        username: username.trim(),
        password: password.trim(),
        notes: notes.trim() || undefined,
      })
      
      setName('')
      setUsername('')
      setPassword('')
      setNotes('')
      onClose()
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to add secret'
      setError(errorMsg)
    }
  }

  return (
    <div className="bg-bg-secondary border border-border rounded-xl p-6 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-border">
        <h2 className="text-2xl font-semibold text-text-primary m-0">Add New Secret</h2>
        <button
          onClick={onClose}
          className="bg-transparent border-none text-text-muted cursor-pointer p-1 rounded transition-all hover:bg-bg-tertiary hover:text-text-primary"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6"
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

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-text-secondary">
            Name <span className="text-danger">*</span>
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-4 py-3.5 bg-bg-tertiary border border-border rounded-lg text-text-primary text-sm font-sans transition-all focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(99,102,241,0.1)] placeholder:text-text-muted"
            placeholder="e.g., Gmail, GitHub"
            required
            autoFocus
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="username" className="text-sm font-medium text-text-secondary">
            Username <span className="text-danger">*</span>
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="px-4 py-3.5 bg-bg-tertiary border border-border rounded-lg text-text-primary text-sm font-sans transition-all focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(99,102,241,0.1)] placeholder:text-text-muted"
            placeholder="Enter username or email"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-sm font-medium text-text-secondary">
            Password <span className="text-danger">*</span>
          </label>
          <div className="flex flex-col gap-2">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="px-4 py-3.5 bg-bg-tertiary border border-border rounded-lg text-text-primary text-sm font-sans transition-all focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(99,102,241,0.1)] placeholder:text-text-muted"
              placeholder="Enter password"
              required
            />
            <div className="flex gap-2 items-center flex-wrap">
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="bg-bg-tertiary border border-border rounded-md p-2 cursor-pointer transition-all flex items-center justify-center min-w-[40px] h-10 hover:bg-bg-secondary hover:border-primary"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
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
                    className="w-5 h-5"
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
                type="button"
                onClick={handleCopyPassword}
                className="bg-bg-tertiary border border-border rounded-md p-2 cursor-pointer transition-all flex items-center justify-center min-w-[40px] h-10 hover:bg-bg-secondary hover:border-primary disabled:opacity-50 disabled:cursor-not-allowed"
                title="Copy password"
                disabled={!password}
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
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleGeneratePassword}
                className="bg-gradient-to-r from-primary to-primary-dark border-none rounded-md px-4 py-2 text-white text-sm font-medium cursor-pointer transition-all whitespace-nowrap hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(99,102,241,0.3)] disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
                disabled={isGenerating}
              >
                {isGenerating ? (
                  '...'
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
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                    Generate
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="notes" className="text-sm font-medium text-text-secondary">
            Notes (optional)
          </label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="px-4 py-3.5 bg-bg-tertiary border border-border rounded-lg text-text-primary text-sm font-sans transition-all focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(99,102,241,0.1)] placeholder:text-text-muted resize-y min-h-[80px]"
            placeholder="Additional notes..."
            rows={3}
          />
        </div>

        {error && (
          <div className="px-4 py-3 bg-danger/10 border border-danger rounded-lg text-danger text-sm">
            {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-end mt-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 bg-bg-tertiary border border-border rounded-lg text-text-primary text-sm font-medium cursor-pointer transition-all hover:bg-bg-secondary hover:border-primary"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-primary to-primary-dark border-none rounded-lg text-white text-sm font-semibold cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(99,102,241,0.3)]"
          >
            Save Secret
          </button>
        </div>
      </form>
    </div>
  )
}

