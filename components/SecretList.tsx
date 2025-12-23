'use client'

import { Secret } from '@/lib/vault'
import SecretCard from './SecretCard'

interface SecretListProps {
  secrets: Secret[]
}

export default function SecretList({ secrets }: SecretListProps) {
  if (secrets.length === 0) {
    return (
      <div className="text-center py-16 px-8 bg-bg-secondary rounded-2xl border border-border">
        <div className="mb-4 flex justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-20 h-20 text-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-semibold mb-2 text-text-primary">No secrets yet</h2>
        <p className="text-text-muted text-sm">
          Add your first secret to get started. All data is encrypted and secure.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-6">
      {secrets.map((secret) => (
        <SecretCard key={secret.id} secret={secret} />
      ))}
    </div>
  )
}

