const ALGORITHM = 'AES-GCM'
const KEY_LENGTH = 256
const IV_LENGTH = 12
const SALT_LENGTH = 16
const ITERATIONS = 100000

async function deriveKey(
  password: string,
  salt: Uint8Array,
  iterations: number = ITERATIONS
): Promise<CryptoKey> {
  const encoder = new TextEncoder()
  
  const passwordKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits', 'deriveKey']
  )

  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: iterations,
      hash: 'SHA-256',
    },
    passwordKey,
    {
      name: ALGORITHM,
      length: KEY_LENGTH,
    },
    false,
    ['encrypt', 'decrypt']
  )
}

function generateSalt(): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(SALT_LENGTH))
}

function generateIV(): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(IV_LENGTH))
}

export async function encryptData(
  data: string,
  password: string,
  salt?: Uint8Array
): Promise<{ encrypted: string; salt: string; iv: string }> {
  if (!salt) {
    salt = generateSalt()
  }

  const key = await deriveKey(password, salt)
  const iv = generateIV()
  const encoder = new TextEncoder()
  const dataBuffer = encoder.encode(data)

  const encryptedBuffer = await crypto.subtle.encrypt(
    {
      name: ALGORITHM,
      iv: iv,
    },
    key,
    dataBuffer
  )

  const encryptedArray = Array.from(new Uint8Array(encryptedBuffer))
  const encryptedBase64 = btoa(String.fromCharCode(...encryptedArray))
  const saltBase64 = btoa(String.fromCharCode(...Array.from(salt)))
  const ivBase64 = btoa(String.fromCharCode(...Array.from(iv)))

  return {
    encrypted: encryptedBase64,
    salt: saltBase64,
    iv: ivBase64,
  }
}

export async function decryptData(
  encryptedData: string,
  salt: string,
  iv: string,
  password: string
): Promise<string> {
  try {
    const encryptedArray = Uint8Array.from(
      atob(encryptedData),
      (c) => c.charCodeAt(0)
    )
    const saltArray = Uint8Array.from(atob(salt), (c) => c.charCodeAt(0))
    const ivArray = Uint8Array.from(atob(iv), (c) => c.charCodeAt(0))

    const key = await deriveKey(password, saltArray)

    const decryptedBuffer = await crypto.subtle.decrypt(
      {
        name: ALGORITHM,
        iv: ivArray,
      },
      key,
      encryptedArray
    )

    const decoder = new TextDecoder()
    return decoder.decode(decryptedBuffer)
  } catch (error) {
    throw new Error('Failed to decrypt. Please check your password.')
  }
}

export function generatePassword(
  length: number = 16,
  includeNumbers: boolean = true,
  includeSymbols: boolean = true
): string {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz'
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const numbers = '0123456789'
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?'

  let charset = lowercase + uppercase
  if (includeNumbers) charset += numbers
  if (includeSymbols) charset += symbols

  const array = new Uint8Array(length)
  crypto.getRandomValues(array)

  return Array.from(array)
    .map((x) => charset[x % charset.length])
    .join('')
}

