// src/components/PenggoMascot.jsx
import { motion } from 'framer-motion'

export default function PenggoMascot({
  mood = 'happy',      // Pilihan: 'happy' | 'cheering' | 'encouraging'
  size = 'md',         // Pilihan: 'sm' | 'md' | 'lg'
  reduceMotion = false // Jika true (Mode Autis), animasi otomatis ditenangkan
}) {
  // Pengaturan ukuran maskot
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-32 h-32 md:w-40 md:h-40',
    lg: 'w-44 h-44 md:w-56 md:h-56',
  }

  // Atur gerakan berdasarkan mood & status reduceMotion
  const getAnimation = () => {
    if (reduceMotion) return {} // Diam tenang untuk Mode Autis
    if (mood === 'cheering') {
      return { y: [0, -16, 0], rotate: [0, -4, 4, 0] }
    }
    return { y: [0, -8, 0] } // Gerakan napas/melayang lembut
  }

  return (
    <motion.div
      animate={getAnimation()}
      transition={{
        repeat: Infinity,
        duration: mood === 'cheering' ? 0.9 : 2.6,
        ease: 'easeInOut',
      }}
      className={`${sizeClasses[size]} select-none flex-shrink-0`}
      aria-label="Maskot Penggo si Penguin"
    >
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
        {/* Kaki Penguin (Oranye Hangat) */}
        <ellipse cx="75" cy="182" rx="18" ry="10" fill="#FB923C" />
        <ellipse cx="125" cy="182" rx="18" ry="10" fill="#FB923C" />

        {/* Sayap Kiri & Kanan (Melambai jika cheering) */}
        <ellipse
          cx="38"
          cy={mood === 'cheering' ? '95' : '120'}
          rx="18"
          ry="34"
          transform={mood === 'cheering' ? 'rotate(-35 38 95)' : 'rotate(18 38 120)'}
          fill="#0284C7"
        />
        <ellipse
          cx="162"
          cy={mood === 'cheering' ? '95' : '120'}
          rx="18"
          ry="34"
          transform={mood === 'cheering' ? 'rotate(35 162 95)' : 'rotate(-18 162 120)'}
          fill="#0284C7"
        />

        {/* Badan Luar (Biru Langit Brand Penggo) */}
        <ellipse cx="100" cy="112" rx="64" ry="72" fill="#0EA5E9" />

        {/* Perut Putih Hangat */}
        <ellipse cx="100" cy="126" rx="46" ry="52" fill="#FFFDF7" />

        {/* Area Wajah Putih */}
        <circle cx="80" cy="82" r="24" fill="#FFFDF7" />
        <circle cx="120" cy="82" r="24" fill="#FFFDF7" />

        {/* Mata Kiri & Kanan */}
        {mood === 'cheering' ? (
          // Mata tersenyum melengkung (senang sekali!)
          <>
            <path d="M70 82 Q78 72 86 82" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M114 82 Q122 72 130 82" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" fill="none" />
          </>
        ) : (
          // Mata bulat ramah dengan kilau cahaya
          <>
            <circle cx="78" cy="80" r="8" fill="#0F172A" />
            <circle cx="81" cy="77" r="3" fill="#FFFFFF" />
            <circle cx="122" cy="80" r="8" fill="#0F172A" />
            <circle cx="125" cy="77" r="3" fill="#FFFFFF" />
          </>
        )}

        {/* Pipi Merona Lembut */}
        <ellipse cx="62" cy="95" rx="9" ry="5" fill="#FDA4AF" opacity="0.7" />
        <ellipse cx="138" cy="95" rx="9" ry="5" fill="#FDA4AF" opacity="0.7" />

        {/* Paruh Oranye Ramah */}
        <path
          d="M88 94 Q100 112 112 94 Q100 88 88 94 Z"
          fill="#F97316"
        />

        {/* Jambul Kecil Lucu di Atas Kepala */}
        <path d="M96 42 Q100 26 108 38" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" fill="none" />
      </svg>
    </motion.div>
  )
}