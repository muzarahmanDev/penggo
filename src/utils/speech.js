// src/utils/speech.js

let currentAudio = null
let cachedVoices = []

// Memuat dan menyimpan daftar suara yang tersedia di browser
function loadVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return []
  cachedVoices = window.speechSynthesis.getVoices()
  return cachedVoices
}

// Browser sering memuat daftar suara secara asynchronous, jadi kita dengarkan event-nya
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices()
  window.speechSynthesis.onvoiceschanged = loadVoices
}

// Memilih suara Bahasa Indonesia paling natural yang tersedia di perangkat
function getBestIndonesianVoice() {
  const voices = cachedVoices.length > 0 ? cachedVoices : loadVoices()

  // Filter hanya suara berbahasa Indonesia (id-ID atau id_ID)
  const idVoices = voices.filter((v) =>
    v.lang.toLowerCase().replace('_', '-').startsWith('id')
  )

  if (idVoices.length === 0) return null

  // Urutan prioritas: 1. Suara Natural/Online (Edge), 2. Suara Google, 3. Suara ID lainnya
  return (
    idVoices.find((v) => v.name.toLowerCase().includes('natural')) ||
    idVoices.find((v) => v.name.toLowerCase().includes('google')) ||
    idVoices[0]
  )
}

/**
 * Memutar suara: prioritaskan file MP3 ekspresif jika ada,
 * jika tidak ada maka gunakan suara TTS paling natural.
 */
export function speakText(text, { isSoundOn = true, rate = 0.85, audioUrl = null } = {}) {
  if (!isSoundOn || typeof window === 'undefined') return

  // Hentikan suara atau audio sebelumnya agar tidak bertumpuk
  stopSpeech()

  // JALUR 1: Jika ada file MP3 khusus (misal '/audio/kucing.mp3')
  if (audioUrl) {
    currentAudio = new Audio(audioUrl)
    currentAudio.play().catch(() => {
      // Jika file MP3 gagal diputar, otomatis fallback ke Text-to-Speech
      speakWithTTS(text, rate)
    })
    return
  }

  // JALUR 2: Gunakan Web Speech API dengan voice terbaik
  speakWithTTS(text, rate)
}

function speakWithTTS(text, rate) {
  if (!('speechSynthesis' in window)) return

  const utterance = new SpeechSynthesisUtterance(text)
  const bestVoice = getBestIndonesianVoice()

  if (bestVoice) {
    utterance.voice = bestVoice
  }

  utterance.lang = 'id-ID'
  utterance.rate = rate
  utterance.pitch = 1.05

  window.speechSynthesis.speak(utterance)
}

export function stopSpeech() {
  if (currentAudio) {
    currentAudio.pause()
    currentAudio.currentTime = 0
    currentAudio = null
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}