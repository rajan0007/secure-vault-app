export async function copyToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text)
    
    setTimeout(async () => {
      try {
        await navigator.clipboard.writeText('')
      } catch (err) {
      }
    }, 30000)
  } catch (err) {
    throw new Error('Failed to copy to clipboard. Please check browser permissions.')
  }
}

