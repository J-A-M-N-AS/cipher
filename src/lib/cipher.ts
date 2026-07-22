export function processCaesarCipher(
  text: string,
  shift: number,
  mode: 'encrypt' | 'decrypt'
): string {
  // Normalize shift to be within 0-25 and handle negative shifts
  const normalizedShift = ((shift % 26) + 26) % 26;
  const finalShift = mode === 'encrypt' ? normalizedShift : (26 - normalizedShift) % 26;

  return text.replace(/[a-zA-Z]/g, (char) => {
    const base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - base + finalShift) % 26) + base);
  });
}
