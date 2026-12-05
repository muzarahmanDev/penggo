// src/pages/ExplorePage.jsx
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Volume2 } from 'lucide-react'
import { useMode } from '../context/ModeContext'
import { speakText, stopSpeech } from '../utils/speech'
import PenggoMascot from '../components/PenggoMascot'

export default function ExplorePage({ moduleData, onGoToGame }) {
  const { currentMode, isSoundOn } = useMode()
  const { theme, reduceMotion, speechRate, visualFeedbackHeavy } = currentMode

  // Hewan yang sedang aktif dipilih murid (default: item pertama, yaitu Kucing)
  const [selectedItem, setSelectedItem] = useState(moduleData.items[0])

  // Hentikan suara jika murid keluar dari halaman ini
  useEffect(() => {
    return () => stopSpeech()
  }, [])

  // Fungsi saat murid menyentuh salah satu kartu hewan di Smart TV
  const handleSelectItem = (item) => {
    setSelectedItem(item)
    speakText(item.speechDesc, { isSoundOn, rate: speechRate })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* PANEL FOKUS KIRI (Menampilkan Hewan yang Disentuh secara Besar & Jelas) */}
      <div className={`lg:col-span-5 ${theme.cardBg} border-4 ${theme.cardBorder} rounded-3xl p-6 md:p-8 flex flex-col items-center text-center shadow-md`}>
        <div className="flex items-center gap-3 mb-4">
          <PenggoMascot mood="cheering" size="sm" reduceMotion={reduceMotion} />
          <p className={`text-lg font-extrabold ${theme.accentText}`}>
            Penggo bilang:
          </p>
        </div>

        {/* Kartu Gambar Utama */}
        <motion.div
          key={selectedItem.id}
          initial={reduceMotion ? { opacity: 0.7 } : { scale: 0.85, opacity: 0 }}
          animate={reduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 250, damping: 18 }}
          className={`w-48 h-48 md:w-56 md:h-56 rounded-3xl border-4 ${theme.cardBorder} ${selectedItem.cardTint} flex items-center justify-center text-8xl md:text-9xl mb-5 shadow-inner select-none`}
        >
          {selectedItem.emoji}
        </motion.div>

        {/* Nama Hewan & Pemenggalan Suku Kata */}
        <h2 className={`text-4xl md:text-5xl font-black mb-2 ${theme.headingText}`}>
          {selectedItem.name}
        </h2>

        <p className={`text-2xl font-black tracking-widest mb-4 ${theme.accentText}`}>
          {selectedItem.syllables}
        </p>

        {/* Indikator Visual Suara (Sangat membantu Mode Tunarungu!) */}
        <div className={`w-full rounded-2xl p-4 mb-6 border-2 ${visualFeedbackHeavy ? 'border-sky-600 bg-sky-50' : 'border-slate-200 bg-slate-50'}`}>
          <p className={`font-black ${visualFeedbackHeavy ? 'text-2xl text-sky-900' : 'text-xl text-slate-700'}`}>
            💬 "{selectedItem.soundText}"
          </p>
        </div>

        {/* Tombol Ulangi Suara */}
        <button
          onClick={() => speakText(selectedItem.speechDesc, { isSoundOn, rate: speechRate })}
          className={`w-full py-4 rounded-2xl font-extrabold text-xl flex items-center justify-center gap-3 cursor-pointer mb-3 ${theme.primaryBtn}`}
        >
          <Volume2 className="w-7 h-7" />
          <span>Dengarkan Lagi</span>
        </button>

        {/* Tombol Pintas ke Mini-Game */}
        <button
          onClick={onGoToGame}
          className="w-full py-3.5 rounded-2xl font-extrabold text-lg bg-amber-400 hover:bg-amber-500 text-slate-900 border-b-4 border-amber-600 active:border-b-0 active:translate-y-1 cursor-pointer"
        >
          Sudah Kenal? Ayo Bermain! 🎮
        </button>
      </div>

      {/* PANEL KANAN (Grid Kartu Sentuh untuk Anak) */}
      <div className="lg:col-span-7">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5">
          {moduleData.items.map((item) => {
            const isActive = selectedItem.id === item.id

            return (
              <motion.button
                key={item.id}
                onClick={() => handleSelectItem(item)}
                whileTap={reduceMotion ? {} : { scale: 0.94 }}
                className={`${theme.cardBg} rounded-3xl p-5 md:p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all focus:outline-none ${
                  isActive
                    ? `border-4 border-sky-500 ring-4 ring-sky-200 shadow-lg`
                    : `border-4 ${theme.cardBorder} shadow-sm hover:shadow-md`
                }`}
              >
                <div className={`w-24 h-24 md:w-28 md:h-28 rounded-2xl ${item.cardTint} flex items-center justify-center text-6xl md:text-7xl mb-3 select-none`}>
                  {item.emoji}
                </div>
                <span className={`text-2xl font-black ${theme.headingText}`}>
                  {item.name}
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>

    </div>
  )
}