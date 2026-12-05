// src/context/ModeContext.jsx
import { createContext, useContext, useState, useEffect } from 'react'
import { ABK_MODES } from '../config/modes'

// 1. Membuat "wadah" Context
const ModeContext = createContext()

// 2. Provider: Pembungkus aplikasi yang membagikan data ke seluruh komponen di dalamnya
export function ModeProvider({ children }) {
  // Cek apakah di Smart TV/browser sudah pernah tersimpan pilihan mode sebelumnya
  const [activeModeId, setActiveModeId] = useState(() => {
    return localStorage.getItem('penggo_mode') || null
  })

  // Status suara (default: nyala, kecuali nanti dimatikan guru)
  const [isSoundOn, setIsSoundOn] = useState(true)

  // Setiap kali activeModeId berubah, simpan otomatis ke localStorage
  useEffect(() => {
    if (activeModeId) {
      localStorage.setItem('penggo_mode', activeModeId)
    } else {
      localStorage.removeItem('penggo_mode')
    }
  }, [activeModeId])

  // Ambil detail konfigurasi tema berdasarkan ID mode (jika belum pilih, pakai default tunagrahita)
  const currentMode = activeModeId ? ABK_MODES[activeModeId] : ABK_MODES.tunagrahita

  // Fungsi untuk memilih mode
  const selectMode = (modeId) => {
    setActiveModeId(modeId)
  }

  // Fungsi untuk kembali ke layar pilih mode (saat guru klik "Ganti Mode")
  const resetMode = () => {
    setActiveModeId(null)
  }

  // Fungsi untuk menyalakan/mematikan suara
  const toggleSound = () => {
    setIsSoundOn((prev) => !prev)
  }

  return (
    <ModeContext.Provider
      value={{
        activeModeId,
        currentMode,
        selectMode,
        resetMode,
        isSoundOn,
        toggleSound,
      }}
    >
      {children}
    </ModeContext.Provider>
  )
}

// 3. Custom Hook: Cara singkat memanggil data Context dari komponen mana saja
export function useMode() {
  const context = useContext(ModeContext)
  if (!context) {
    throw new Error('useMode harus digunakan di dalam ModeProvider!')
  }
  return context
}