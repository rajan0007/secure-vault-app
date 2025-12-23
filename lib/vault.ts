import { encryptData, decryptData } from './crypto'

export interface Secret {
  id: string
  name: string
  username: string
  password: string
  notes?: string
}

interface EncryptedVault {
  data: string
  salt: string
  iv: string
}

const VAULT_STORAGE_KEY = 'secure_vault_data'

export async function saveSecrets(
  secrets: Secret[],
  masterPassword: string
): Promise<void> {
  if (typeof window === 'undefined') {
    throw new Error('localStorage is only available in the browser')
  }

  const secretsJson = JSON.stringify(secrets)
  const encrypted = await encryptData(secretsJson, masterPassword)

  const vault: EncryptedVault = {
    data: encrypted.encrypted,
    salt: encrypted.salt,
    iv: encrypted.iv,
  }

  localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(vault))
}

export async function loadSecrets(
  masterPassword: string
): Promise<Secret[]> {
  if (typeof window === 'undefined') {
    throw new Error('localStorage is only available in the browser')
  }

  const vaultJson = localStorage.getItem(VAULT_STORAGE_KEY)

  if (!vaultJson) {
    return []
  }

  try {
    const vault: EncryptedVault = JSON.parse(vaultJson)
    const decryptedJson = await decryptData(
      vault.data,
      vault.salt,
      vault.iv,
      masterPassword
    )
    return JSON.parse(decryptedJson) as Secret[]
  } catch (error) {
    throw new Error('Failed to decrypt vault. Please check your password.')
  }
}

export function vaultExists(): boolean {
  if (typeof window === 'undefined') {
    return false
  }
  return localStorage.getItem(VAULT_STORAGE_KEY) !== null
}

export function clearVault(): void {
  if (typeof window === 'undefined') {
    return
  }
  localStorage.removeItem(VAULT_STORAGE_KEY)
}

