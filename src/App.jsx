// src/App.jsx
import { RefreshCw, Volume2, VolumeX } from 'lucide-react'
import { useMode } from './context/ModeContext'
import ModeSelection from './pages/ModeSelection'
import PenggoMascot from './components/PenggoMascot'

function App() {
  const { activeModeId, currentMode, resetMode, isSoundOn, toggleSound } = useMode()

  // Jika guru belum memilih mode, tampilkan Layar 1 (Pilih Mode)
  if (!activeModeId) {
    return <ModeSelection />
  }

  // Ambil warna & aturan dari mode yang sedang aktif
  const { theme, reduceMotion } = currentMode

  return (
    <div className={`min-h-screen ${theme.pageBg} transition-colors duration-300 p-6 md:p-10`}>
      <div className="max-w-5xl mx-auto">
        
        {/* Header Atas Ramah Guru & Smart TV */}
        <header className={`${theme.cardBg} border-2 ${theme.cardBorder} rounded-3xl p-4 md:p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm mb-10`}>
          <div className="flex items-center gap-3">
            <PenggoMascot mood="happy" size="sm" reduceMotion={reduceMotion} />
            <div>
              <h1 className={`text-2xl font-black ${theme.accentText}`}>Penggo</h1>
              <span className={`inline-block text-xs md:text-sm font-extrabold px-3 py-0.5 rounded-full border ${theme.badge}`}>
                {currentMode.badgeText}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Tombol Suara On/Off */}
            <button
              onClick={toggleSound}
              className={`p-3.5 rounded-2xl border-2 ${theme.cardBorder} ${theme.headingText} hover:opacity-80 cursor-pointer flex items-center gap-2 font-bold`}
              title={isSoundOn ? 'Matikan Suara' : 'Nyalakan Suara'}
            >
              {isSoundOn ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6 text-rose-500" />}
              <span className="hidden sm:inline">{isSoundOn ? 'Suara Aktif' : 'Suara Mati'}</span>
            </button>

            {/* Tombol Ganti Mode Kapan Saja */}
            <button
              onClick={resetMode}
              className={`px-5 py-3.5 rounded-2xl font-extrabold flex items-center gap-2 cursor-pointer ${theme.primaryBtn}`}
            >
              <RefreshCw className="w-5 h-5" />
              <span>Ganti Mode</span>
            </button>
          </div>
        </header>

        {/* Area Konten Sementara (Di Fase 2 ini akan jadi Menu Modul Belajar & Game!) */}
        <main className={`${theme.cardBg} border-4 ${theme.cardBorder} rounded-3xl p-8 md:p-12 text-center shadow-md flex flex-col items-center`}>
          <PenggoMascot mood="cheering" size="lg" reduceMotion={reduceMotion} />
          
          <h2 className={`text-3xl md:text-4xl font-black mt-6 mb-3 ${theme.headingText}`}>
            Hore! {currentMode.name} Aktif!
          </h2>
          
          <p className={`text-lg md:text-xl font-bold max-w-xl ${theme.subText}`}>
            {reduceMotion
              ? 'Perhatikan: Di Mode Autis, warna berubah menjadi pastel tenang dan Maskot Penggo berhenti melompat agar nyaman bagi sensorik anak.'
              : currentMode.visualFeedbackHeavy
              ? 'Perhatikan: Di Mode Tunarungu, kontras teks dan bingkai menjadi sangat tegas dan jelas.'
              : 'Perhatikan: Di Mode Tunagrahita, warna cerah dan Maskot Penggo melompat ceria untuk memberi semangat!'}
          </p>
        </main>

      </div>
    </div>
  )
}

export default App