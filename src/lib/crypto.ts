// Generate UUID-like string from number
export function generateUUIDSegment(seed: number, length: number): string {
  let result = ''
  let current = seed
  for (let i = 0; i < length; i++) {
    current = (current * 9301 + 49297) % 233280
    result += (current % 16).toString(16)
  }
  return result
}

// Main encryption export function - produces UUID-like format
export function encryptText(
  text: string,
  key = 'EW^reB0tm}p)R3w+7=+0YG0[XpUOSPfy'
): string {
  if (!text || !key) return ''

  // Combine text and key to create a unique seed
  let seed = 0
  const combined = text + key
  for (let i = 0; i < combined.length; i++) {
    seed = (seed << 5) - seed + combined.charCodeAt(i)
    seed = seed & seed // Convert to 32-bit integer
  }

  // Make seed positive
  seed = Math.abs(seed)

  // Store the actual encrypted data
  let encryptedData = ''
  for (let i = 0; i < text.length; i++) {
    const keyChar = key.charCodeAt(i % key.length)
    const textChar = text.charCodeAt(i)
    const encrypted = textChar ^ keyChar
    encryptedData += encrypted.toString(16).padStart(4, '0')
  }

  // Generate UUID-like segments based on seed
  const seg1 = generateUUIDSegment(seed, 8)
  const seg2 = generateUUIDSegment(seed + 1, 4)
  const seg3 = generateUUIDSegment(seed + 2, 4)
  const seg4 = generateUUIDSegment(seed + 3, 4)
  const seg5 = generateUUIDSegment(seed + 4, 12)

  // Combine UUID format with encrypted data
  const uuid = `${seg1}-${seg2}-${seg3}-${seg4}`

  // Encode the length and data
  const lengthHex = text.length.toString(16).padStart(4, '0')

  //   return `${uuid}:${lengthHex}${encryptedData}`
  return `${uuid}:${lengthHex}${encryptedData}`
}

// Decryption export function
export function decryptText(
  encryptedText: string,
  key = 'EW^reB0tm}p)R3w+7=+0YG0[XpUOSPfy'
): string {
  if (!encryptedText || !key) return ''

  try {
    // Split UUID and data
    const parts = encryptedText.split(':')
    if (parts.length !== 2) return ''

    const dataHex = parts[1]

    // Extract length
    const length = parseInt(dataHex?.substring(0, 4), 16)
    const encrypted = dataHex?.substring(4)

    // Decrypt
    let decrypted = ''
    for (let i = 0; i < length; i++) {
      const encryptedChar = parseInt(encrypted?.substring(i * 4, i * 4 + 4), 16)
      const keyChar = key.charCodeAt(i % key.length)
      const decryptedChar = encryptedChar ^ keyChar
      decrypted += String.fromCharCode(decryptedChar)
    }

    return decrypted
  } catch {
    return ''
  }
}

export function validateInput(
  text: string,
  password: string,
  mode: string
): string {
  if (!text.trim()) {
    return 'Please enter text to process'
  }
  if (!password.trim()) {
    return 'Please enter a password'
  }
  if (password.length < 4) {
    return 'Password must be at least 4 characters long'
  }
  if (mode === 'decrypt' && !text.includes(':')) {
    return 'Invalid encrypted text format'
  }
  return ''
}
