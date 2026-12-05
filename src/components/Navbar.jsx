// src/components/Navbar.jsx
import { useState } from 'react'
import { ArrowLeft, Lightbulb, RefreshCw, Volume2, VolumeX, X } from 'lucide-react'
import { useMode } from '../context/ModeContext'
import PenggoMascot from './PenggoMascot'

export default function Navbar({ showBack = false, onBack, teacherTip }) {
  const { currentMode, resetMode, isSoundOn, toggleSound } = useMode()
  const [isTipsOpen, setIsTipsOpen] = useState(false)
  const { theme, reduceMotion } = currentMode

  return (
    <>
      <header className={`${theme.cardBg} border-2 ${theme.cardBorder} rounded-3xl p-4 md:p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm mb-8`}>
        {/* Bagian Kiri: Tombol Kembali (jika di dalam modul) + Logo Penggo */}
        <div className="flex items-center gap-3 md:gap-4">
          {showBack && (
            <button
              onClick={onBack}
              className={`p-3 rounded-2xl border-2 ${theme.cardBorder} ${theme.headingText} hover:opacity-80 cursor-pointer flex items-center gap-2 font-extrabold`}
              aria-label="Kembali ke Beranda"
            >
              <ArrowLeft className="w-6 h-6" />
              <span className="hidden sm:inline">Kembali</span>
            </button>
          )}

          <div className="flex items-center gap-3">
            <PenggoMascot mood="happy" size="sm" reduceMotion={reduceMotion} />
            <div>
              <h1 className={`text-2xl font-black leading-none mb-1 ${theme.accentText}`}>Penggo</h1>
              <span className={`inline-block text-xs md:text-sm font-extrabold px-3 py-0.5 rounded-full border ${theme.badge}`}>
                {currentMode.badgeText}
              </span>
            </div>
          </div>
        </div>

        {/* Bagian Kanan: Tips Guru, Suara, Ganti Mode */}
        <div className="flex flex-wrap items-center gap-2.5 md:gap-3">
          {teacherTip && (
            <button
              onClick={() => setIsTipsOpen(true)}
              className={`px-4 py-3 rounded-2xl border-2 ${theme.cardBorder} ${theme.headingText} hover:opacity-80 cursor-pointer flex items-center gap-2 font-extrabold`}
            >
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <span className="hidden sm:inline">Tips Guru</span>
            </button>
          )}

          <button
            onClick={toggleSound}
            className={`px-4 py-3 rounded-2xl border-2 ${theme.cardBorder} ${theme.headingText} hover:opacity-80 cursor-pointer flex items-center gap-2 font-extrabold`}
            title={isSoundOn ? 'Matikan Suara' : 'Nyalakan Suara'}
          >
            {isSoundOn ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6 text-rose-500" />}
            <span className="hidden md:inline">{isSoundOn ? 'Suara Aktif' : 'Suara Mati'}</span>
          </button>

          <button
            onClick={resetMode}
            className={`px-4 md:px-5 py-3 rounded-2xl font-extrabold flex items-center gap-2 cursor-pointer ${theme.primaryBtn}`}
          >
            <RefreshCw className="w-5 h-5" />
            <span>Ganti Mode</span>
          </button>
        </div>
      </header>

      {/* Modal Popup Tips Guru */}
      {isTipsOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className={`${theme.cardBg} border-4 ${theme.cardBorder} rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-7 h-7 text-amber-500" />
                <h3 className={`text-2xl font-black ${theme.headingText}`}>
                  Panduan Guru
                </h3>
              </div>
              <button
                onClick={() => setIsTipsOpen(false)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-6 h-6 text-slate-700" />
              </button>
            </div>

            <span className={`inline-block text-sm font-extrabold px-3 py-1 rounded-full border mb-4 ${theme.badge}`}>
              {currentMode.name}
            </span>

            <p className={`text-lg font-bold leading-relaxed mb-6 ${theme.subText}`}>
              {teacherTip}
            </p>

            <button
              onClick={() => setIsTipsOpen(false)}
              className={`w-full py-3.5 rounded-2xl font-extrabold text-lg cursor-pointer ${theme.primaryBtn}`}
            >
              Mengerti, Tutup
            </button>
          </div>
        </div>
      )}
    </>
  )
}