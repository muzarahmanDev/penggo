import { motion } from 'framer-motion'

function App() {
  return (
    // Latar belakang Krem Hangat (#FFFDF7) yang ramah mata di Smart TV
    <div className="min-h-screen bg-[#FFFDF7] flex flex-col items-center justify-center p-6 text-center">
      
      {/* Animasi sederhana ala Duolingo menggunakan Framer Motion */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="bg-white border-4 border-sky-200 rounded-3xl p-10 shadow-xl max-w-lg w-full"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-8xl mb-4"
        >
          🐧
        </motion.div>

        <h1 className="text-4xl font-black text-sky-600 mb-3">
          Halo, ini Penggo!
        </h1>
        
        <p className="text-lg font-bold text-slate-600">
          Setup React, Tailwind CSS v4, Font Nunito, dan Animasi berhasil 100%!
        </p>
      </motion.div>

    </div>
  )
}

export default App