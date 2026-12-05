// src/pages/Dashboard.jsx
import { motion } from 'framer-motion'
import { BookOpen, Gamepad2, Lock } from 'lucide-react'
import { useMode } from '../context/ModeContext'
import { LEARNING_MODULES } from '../data/modules'
import PenggoMascot from '../components/PenggoMascot'

export default function Dashboard({ onSelectActivity }) {
  const { currentMode } = useMode()
  const { theme, reduceMotion } = currentMode

  return (
    <div className="space-y-8">
      {/* Banner Sapaan Penggo */}
      <div className={`${theme.cardBg} border-4 ${theme.cardBorder} rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-sm`}>
        <PenggoMascot mood="happy" size="md" reduceMotion={reduceMotion} />
        <div className="text-center md:text-left">
          <h2 className={`text-3xl md:text-4xl font-black mb-2 ${theme.headingText}`}>
            Yuk Pilih Materi Belajar!
          </h2>
          <p className={`text-lg md:text-xl font-bold ${theme.subText}`}>
            Sentuh salah satu aktivitas di bawah untuk mulai belajar bersama Penggo.
          </p>
        </div>
      </div>

      {/* Daftar Kartu Modul */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {LEARNING_MODULES.map((mod) => {
          if (mod.comingSoon) {
            return (
              <div
                key={mod.id}
                className={`${theme.cardBg} border-2 border-dashed border-slate-300 rounded-3xl p-6 opacity-75 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-5xl grayscale">{mod.emoji}</span>
                    <span className="inline-flex items-center gap-1.5 bg-slate-200 text-slate-700 text-xs font-extrabold px-3 py-1.5 rounded-full">
                      <Lock className="w-3.5 h-3.5" /> Segera Hadir
                    </span>
                  </div>
                  <h3 className={`text-2xl font-black mb-2 ${theme.headingText}`}>{mod.title}</h3>
                  <p className={`text-base font-bold ${theme.subText}`}>{mod.subtitle}</p>
                </div>
              </div>
            )
          }

          return (
            <motion.div
              key={mod.id}
              whileHover={reduceMotion ? {} : { y: -4 }}
              className={`${theme.cardBg} border-4 ${theme.cardBorder} rounded-3xl p-6 shadow-md lg:col-span-3 flex flex-col md:flex-row items-center justify-between gap-6`}
            >
              <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                <div className="w-24 h-24 rounded-3xl bg-sky-50 border-2 border-sky-200 flex items-center justify-center text-6xl flex-shrink-0">
                  {mod.emoji}
                </div>
                <div>
                  <span className={`inline-block text-xs font-extrabold px-3 py-1 rounded-full border mb-2 ${theme.badge}`}>
                    Modul 1 • Siap Dimainkan
                  </span>
                  <h3 className={`text-3xl font-black mb-1 ${theme.headingText}`}>{mod.title}</h3>
                  <p className={`text-lg font-bold ${theme.subText}`}>{mod.subtitle}</p>
                </div>
              </div>

              {/* 2 Tombol Besar Ramah Layar Sentuh Smart TV */}
              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <button
                  onClick={() => onSelectActivity(mod, 'explore')}
                  className={`px-7 py-4 rounded-2xl font-extrabold text-xl flex items-center justify-center gap-3 cursor-pointer ${theme.primaryBtn}`}
                >
                  <BookOpen className="w-7 h-7" />
                  <span>Ayo Kenalan!</span>
                </button>

                <button
                  onClick={() => onSelectActivity(mod, 'game')}
                  className="px-7 py-4 rounded-2xl font-extrabold text-xl flex items-center justify-center gap-3 cursor-pointer bg-amber-400 hover:bg-amber-500 text-slate-900 border-b-4 border-amber-600 active:border-b-0 active:translate-y-1"
                >
                  <Gamepad2 className="w-7 h-7" />
                  <span>Ayo Bermain!</span>
                </button>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}