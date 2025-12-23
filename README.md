# Secure Vault Application

A frontend-only secure password manager built with Next.js and Web Crypto API. All data is encrypted client-side before being stored in localStorage.

## 🚀 Features

### Core Features
- **Secure Encryption**: Uses Web Crypto API with AES-GCM encryption
- **Master Password Protection**: Vault is locked by default and requires master password to unlock
- **Secret Management**: Create, view, and delete secrets
- **Auto-lock**: Vault automatically locks on page refresh
- **No Backend**: Fully client-side, no server required

### Secret Fields
Each secret contains:
- Name (required)
- Username (required)
- Password (required)
- Notes (optional)

### Bonus Features
- ✅ **Password Generator**: Generate strong random passwords
- ✅ **Clipboard Copy**: Copy passwords/usernames with auto-clear after 30 seconds
- ✅ **Search**: Search secrets by name, username, or notes (decrypts in memory only)
- ✅ **Show/Hide Password**: Toggle password visibility
- ✅ **Modern UI**: Beautiful, responsive design with dark theme

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Encryption**: Web Crypto API (AES-GCM, PBKDF2)
- **Storage**: localStorage (encrypted data only)
- **Styling**: CSS Modules

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn

## 🔧 Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

4. **Build for production**:
   ```bash
   npm run build
   npm start
   ```

## 🏗️ Architecture & Design Decisions

### Folder Structure
```
secure-vault-app/
├── app/                    # Next.js app router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main page (lock/unlock logic)
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── LockScreen.tsx    # Lock/unlock interface
│   ├── VaultDashboard.tsx # Main vault interface
│   ├── SecretList.tsx    # List of secrets
│   ├── SecretCard.tsx    # Individual secret card
│   └── SecretForm.tsx     # Add new secret form
├── context/              # React context
│   └── VaultContext.tsx  # Vault state management
├── lib/                  # Utilities
│   ├── crypto.ts         # Encryption/decryption logic
│   ├── vault.ts          # Vault storage operations
│   └── utils.ts          # Helper functions
└── package.json
```

### Security Decisions

#### 1. **Encryption Algorithm**
- **AES-GCM (256-bit)**: Chosen for authenticated encryption, providing both confidentiality and integrity
- **PBKDF2**: Used for key derivation from master password with 100,000 iterations
- **Random IV**: Each encryption uses a unique IV to prevent pattern analysis
- **Random Salt**: Each vault has a unique salt stored with encrypted data

#### 2. **Key Management**
- Master password is **never stored** or persisted
- Encryption key is derived on-the-fly from master password
- Key is kept in memory only during active session
- Key is cleared when vault is locked

#### 3. **Data Storage**
- **Only encrypted data** is stored in localStorage
- Plaintext secrets exist **only in memory** during active session
- Vault structure: `{ data: encryptedString, salt: string, iv: string }`

#### 4. **Security Best Practices**
- Auto-lock on page refresh
- Clipboard auto-clear after 30 seconds
- No third-party crypto libraries (uses native Web Crypto API)
- No backend/API routes (fully client-side)
- Error handling prevents information leakage

### State Management

- **React Context API**: Used for global vault state
- **Separation of Concerns**:
  - UI components handle presentation
  - `lib/crypto.ts` handles encryption logic
  - `lib/vault.ts` handles storage operations
  - Context handles state coordination

### Error Handling

- Clear error messages for users
- Graceful handling of decryption failures
- Validation for required fields
- Confirmation dialogs for destructive actions

## 🔒 Security Considerations

### What's Secure
- ✅ All data encrypted before storage
- ✅ Master password never persisted
- ✅ Encryption key never stored
- ✅ Uses industry-standard encryption (AES-GCM)
- ✅ Strong key derivation (PBKDF2 with 100k iterations)

### Limitations (Frontend-Only)
- ⚠️ **No sync across devices**: Data is stored locally only
- ⚠️ **No password recovery**: Lost master password = lost data
- ⚠️ **Browser dependency**: Requires modern browser with Web Crypto API
- ⚠️ **localStorage limits**: ~5-10MB storage limit
- ⚠️ **XSS vulnerability**: If malicious scripts run, they could access decrypted data in memory

### Recommendations for Production
- Consider adding password strength meter
- Implement password recovery mechanism (with trade-offs)
- Add export/import functionality
- Consider using IndexedDB for larger storage
- Add rate limiting for unlock attempts
- Implement secure password sharing (would require backend)

## 📝 Assumptions Made

1. **Browser Support**: Assumes modern browser with Web Crypto API support (Chrome 37+, Firefox 34+, Safari 11+)
2. **Single User**: Designed for single-user, single-device use
3. **Master Password**: User is responsible for remembering master password (no recovery)
4. **Storage**: localStorage is sufficient for typical use cases
5. **UX**: Auto-lock on refresh is acceptable security trade-off

## 🧪 Testing

To test the application:

1. Create a master password
2. Add some secrets
3. Lock the vault
4. Unlock with correct password
5. Try incorrect password (should show error)
6. Refresh page (should auto-lock)
7. Test search functionality
8. Test password generator
9. Test copy to clipboard

## 📄 License

This project is created for technical assessment purposes.

## 👤 Author

Created as a technical assessment demonstrating:
- Next.js App Router usage
- Web Crypto API implementation
- Security best practices
- Clean architecture and code organization
- Modern UI/UX design

