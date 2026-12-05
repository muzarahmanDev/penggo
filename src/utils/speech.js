// src/utils/speech.js

export function speakText(text, { isSoundOn = true, rate = 0.85 } = {}) {
  // Jangan bersuara jika guru mematikan suara atau browser tidak mendukung speechSynthesis
  if (!isSoundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return
  }

  // Hentikan suara sebelumnya agar tidak bertumpuk jika anak menekan layar berulang kali
  window.speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'id-ID' // Bahasa Indonesia
  utterance.rate = rate    // Kecepatan bicara menyesuaikan mode ABK
  utterance.pitch = 1.05   // Nada sedikit ramah anak

  window.speechSynthesis.speak(utterance)
}

export function stopSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}