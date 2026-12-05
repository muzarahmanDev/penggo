// src/App.jsx
import { useState } from 'react'
import { useMode } from './context/ModeContext'
import ModeSelection from './pages/ModeSelection'
import Dashboard from './pages/Dashboard'
import ExplorePage from './pages/ExplorePage'
import Navbar from './components/Navbar'

function App() {
  const { activeModeId, currentMode } = useMode()

  // Menyimpan modul & aktivitas yang sedang dibuka ('dashboard' | 'explore' | 'game')
  const [selectedModule, setSelectedModule] = useState(null)
  const [activeScreen, setActiveScreen] = useState('dashboard')

  // Jika guru belum memilih mode ABK, tampilkan Layar 1
  if (!activeModeId) {
    return <ModeSelection />
  }

  const { theme } = currentMode

  // Handler saat guru/murid memilih "Ayo Kenalan!" atau "Ayo Bermain!"
  const handleSelectActivity = (mod, activityType) => {
    setSelectedModule(mod)
    setActiveScreen(activityType)
  }

  // Handler untuk kembali ke Beranda Modul
  const handleBackToDashboard = () => {
    setActiveScreen('dashboard')
    setSelectedModule(null)
  }

  // Ambil Tips Guru sesuai modul & mode ABK yang sedang aktif
  const currentTeacherTip = selectedModule?.teacherTips?.[activeModeId] || null

  return (
    <div className={`min-h-screen ${theme.pageBg} transition-colors duration-300 p-4 sm:p-6 md:p-8`}>
      <div className="max-w-6xl mx-auto">
        
        <Navbar
          showBack={activeScreen !== 'dashboard'}
          onBack={handleBackToDashboard}
          teacherTip={currentTeacherTip}
        />

        {activeScreen === 'dashboard' && (
          <Dashboard onSelectActivity={handleSelectActivity} />
        )}

        {activeScreen === 'explore' && selectedModule && (
          <ExplorePage
            moduleData={selectedModule}
            onGoToGame={() => setActiveScreen('game')}
          />
        )}

        {activeScreen === 'game' && (
          <div className={`${theme.cardBg} border-4 ${theme.cardBorder} rounded-3xl p-10 text-center`}>
            <h2 className={`text-3xl font-black mb-3 ${theme.headingText}`}>
              🎮 Mini-Game Tebak Gambar
            </h2>
            <p className={`text-lg font-bold mb-6 ${theme.subText}`}>
              Halaman ini siap kita bangun di Fase 2B berikutnya!
            </p>
            <button
              onClick={() => setActiveScreen('explore')}
              className={`px-6 py-3 rounded-2xl font-extrabold cursor-pointer ${theme.primaryBtn}`}
            >
              Kembali ke Ayo Kenalan
            </button>
          </div>
        )}

      </div>
    </div>
  )
}

export default App