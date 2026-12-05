// src/config/modes.js

export const ABK_MODES = {
  tunagrahita: {
    id: 'tunagrahita',
    name: 'Mode Tunagrahita',
    shortDesc: 'Warna ceria, audio dibacakan lebih pelan & jelas, dengan apresiasi meriah.',
    badgeText: 'Mode Tunagrahita',
    speechRate: 0.75, // Kecepatan suara lebih pelan agar mudah dipahami
    reduceMotion: false, // Animasi aktif penuh
    visualFeedbackHeavy: false,
    theme: {
      pageBg: 'bg-[#FFFDF5]', // Krem hangat ceria
      cardBg: 'bg-white',
      cardBorder: 'border-amber-300',
      accentText: 'text-sky-600',
      headingText: 'text-slate-800',
      subText: 'text-slate-600',
      // Gaya tombol tebal ala Duolingo yang enak ditekan di Smart TV
      primaryBtn: 'bg-sky-500 hover:bg-sky-600 text-white border-b-4 border-sky-700 active:border-b-0 active:translate-y-1',
      badge: 'bg-amber-100 text-amber-800 border-amber-300',
    },
  },

  autis: {
    id: 'autis',
    name: 'Mode Autis',
    shortDesc: 'Warna pastel tenang, minim gerakan/animasi, ramah sensorik & fokus.',
    badgeText: 'Mode Autis (Tenang)',
    speechRate: 0.85,
    reduceMotion: true, // PENTING: Mematikan animasi berlebihan agar tidak sensory overload
    visualFeedbackHeavy: false,
    theme: {
      pageBg: 'bg-[#F3F6F4]', // Hijau sage sangat lembut (tidak menyilaukan)
      cardBg: 'bg-[#FAFBF9]',
      cardBorder: 'border-slate-300',
      accentText: 'text-teal-700',
      headingText: 'text-slate-700',
      subText: 'text-slate-500',
      primaryBtn: 'bg-teal-600 hover:bg-teal-700 text-white', // Tombol tenang tanpa efek pantulan keras
      badge: 'bg-teal-100 text-teal-800 border-teal-300',
    },
  },

  tunarungu: {
    id: 'tunarungu',
    name: 'Mode Tunarungu',
    shortDesc: 'Fokus visual kuat, teks besar & kontras tinggi, indikator warna yang jelas.',
    badgeText: 'Mode Tunarungu (Visual)',
    speechRate: 0.9,
    reduceMotion: false,
    visualFeedbackHeavy: true, // Menekankan teks besar & indikator visual
    theme: {
      pageBg: 'bg-[#F8FAFC]', // Abu sangat terang dengan kontras tinggi
      cardBg: 'bg-white',
      cardBorder: 'border-sky-600',
      accentText: 'text-sky-800',
      headingText: 'text-slate-950', // Hitam pekat agar kontras maksimal
      subText: 'text-slate-700',
      primaryBtn: 'bg-sky-700 hover:bg-sky-800 text-white border-b-4 border-sky-950 active:border-b-0 active:translate-y-1',
      badge: 'bg-sky-100 text-sky-900 border-sky-500',
    },
  },
}

// Mengubah object di atas menjadi array agar mudah di-looping (seperti @foreach di Blade)
export const ABK_MODE_LIST = Object.values(ABK_MODES)