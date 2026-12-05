// src/pages/ModeSelection.jsx
import { motion } from 'framer-motion'
import { Heart, Sparkles, Eye } from 'lucide-react'
import { ABK_MODE_LIST } from '../config/modes'
import { useMode } from '../context/ModeContext'
import PenggoMascot from '../components/PenggoMascot'

// Memetakan ikon yang cocok untuk setiap mode
const MODE_ICONS = {
  tunagrahita: Heart,
  autis: Sparkles,
  tunarungu: Eye,
}

export default function ModeSelection() {
  const { selectMode } = useMode()

  return (
    <div className="min-h-screen bg-[#FFFDF7] flex flex-col items-center justify-center p-6 md:p-10">
      <div className="max-w-5xl w-full flex flex-col items-center">
        
        {/* Bagian Atas: Maskot Penggo & Sapaan */}
        <div className="flex flex-col md:flex-row items-center gap-6 mb-10 text-center md:text-left">
          <PenggoMascot mood="happy" size="md" />
          <div>
            <span className="inline-block bg-sky-100 text-sky-700 font-extrabold px-4 py-1.5 rounded-full text-sm md:text-base mb-3">
              Selamat Datang di Penggo 🐧
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-slate-800 leading-tight mb-2">
              Halo! Mau belajar dengan mode apa hari ini?
            </h1>
            <p className="text-lg md:text-xl font-bold text-slate-500">
              Pilih mode yang paling nyaman untuk murid. Guru bisa menggantinya kapan saja.
            </p>
          </div>
        </div>

        {/* Bagian Bawah: 3 Kartu Besar Ramah Sentuh Smart TV */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {ABK_MODE_LIST.map((mode) => {
            const IconComponent = MODE_ICONS[mode.id]

            return (
              <motion.button
                key={mode.id}
                onClick={() => selectMode(mode.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`${mode.theme.cardBg} border-4 ${mode.theme.cardBorder} rounded-3xl p-7 text-left shadow-lg hover:shadow-xl transition-shadow flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-4 focus:ring-sky-300`}
              >
                <div>
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-5 border-2 ${mode.theme.badge}`}>
                    <IconComponent className="w-9 h-9" />
                  </div>
                  
                  <h2 className={`text-2xl md:text-3xl font-black mb-3 ${mode.theme.headingText}`}>
                    {mode.name}
                  </h2>
                  
                  <p className={`text-base md:text-lg font-bold leading-relaxed mb-6 ${mode.theme.subText}`}>
                    {mode.shortDesc}
                  </p>
                </div>

                <div className={`w-full py-3.5 px-5 rounded-2xl font-extrabold text-center text-lg ${mode.theme.primaryBtn}`}>
                  Pilih Mode Ini
                </div>
              </motion.button>
            )
          })}
        </div>

      </div>
    </div>
  )
}