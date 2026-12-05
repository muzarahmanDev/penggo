// src/pages/GamePage.jsx
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Volume2, ArrowRight, RotateCcw, Home, Star, CheckCircle2 } from 'lucide-react'
import { useMode } from '../context/ModeContext'
import { speakText, stopSpeech } from '../utils/speech'
import PenggoMascot from '../components/PenggoMascot'

// Fungsi bantu untuk mengacak urutan array (Fisher-Yates Shuffle)
function shuffleArray(array) {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Membuat daftar 5 soal acak beserta 3 pilihan gambar untuk tiap soal
function generateQuestions(items, totalRounds = 5) {
  const targets = shuffleArray(items).slice(0, Math.min(totalRounds, items.length))

  return targets.map((target) => {
    // Ambil 2 pengecoh (distractor) selain hewan target
    const distractors = shuffleArray(items.filter((item) => item.id !== target.id)).slice(0, 2)
    const options = shuffleArray([target, ...distractors])

    return {
      target,
      options,
    }
  })
}

export default function GamePage({ moduleData, onBackToDashboard }) {
  const { currentMode, isSoundOn } = useMode()
  const { theme, reduceMotion, speechRate, visualFeedbackHeavy } = currentMode

  // State daftar soal & progres permainan
  const [questions, setQuestions] = useState(() => generateQuestions(moduleData.items, 5))
  const [currentIndex, setCurrentIndex] = useState(0)
  const [wrongIds, setWrongIds] = useState([]) // Menyimpan pilihan salah yang sudah disentuh di soal ini
  const [roundStatus, setRoundStatus] = useState('playing') // 'playing' | 'wrong' | 'correct'
  const [isFinished, setIsFinished] = useState(false)

  const currentQuestion = questions[currentIndex]

  // Bacakan instruksi soal otomatis setiap berpindah ke soal baru
  useEffect(() => {
    if (!isFinished && currentQuestion) {
      speakText(`Sentuh gambar ${currentQuestion.target.name}!`, {
        isSoundOn,
        rate: speechRate,
      })
    }
    return () => stopSpeech()
  }, [currentIndex, isFinished, currentQuestion, isSoundOn, speechRate])

  // Bacakan ucapan selamat saat masuk layar perayaan
  useEffect(() => {
    if (isFinished) {
      speakText('Hore! Kamu hebat sekali sudah menyelesaikan permainan!', {
        isSoundOn,
        rate: speechRate,
      })
    }
  }, [isFinished, isSoundOn, speechRate])

  // Handler saat anak menyentuh salah satu kartu gambar di Smart TV
  const handlePickOption = (pickedItem) => {
    // Jika soal ini sudah terjawab benar atau kartu ini sudah ditandai salah, abaikan sentuhan
    if (roundStatus === 'correct' || wrongIds.includes(pickedItem.id)) return

    if (pickedItem.id === currentQuestion.target.id) {
      // JAWABAN BENAR!
      setRoundStatus('correct')
      speakText(`Hebat sekali! Itu gambar ${currentQuestion.target.name}!`, {
        isSoundOn,
        rate: speechRate,
        audioUrl: currentQuestion.target.audioUrl,
      })
    } else {
      // JAWABAN BELUM TEPAT (Gentle Feedback: tanpa hukuman, cukup eliminasi kartu salah)
      setWrongIds((prev) => [...prev, pickedItem.id])
      setRoundStatus('wrong')
      speakText(`Yuk coba lagi! Cari gambar ${currentQuestion.target.name}!`, {
        isSoundOn,
        rate: speechRate,
      })
    }
  }

  // Pindah ke soal berikutnya atau ke Layar Perayaan
  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1)
      setWrongIds([])
      setRoundStatus('playing')
    } else {
      setIsFinished(true)
    }
  }

  // Mulai ulang permainan dengan soal yang diacak kembali
  const handleRestartGame = () => {
    setQuestions(generateQuestions(moduleData.items, 5))
    setCurrentIndex(0)
    setWrongIds([])
    setRoundStatus('playing')
    setIsFinished(false)
  }

  // =========================================================
  // TAMPILAN 1: LAYAR PERAYAAN (SETELAH 5 SOAL SELESAI)
  // =========================================================
  if (isFinished) {
    return (
      <motion.div
        initial={reduceMotion ? { opacity: 0.8 } : { scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`${theme.cardBg} border-4 ${theme.cardBorder} rounded-3xl p-8 md:p-12 text-center shadow-lg flex flex-col items-center`}
      >
        <PenggoMascot mood="cheering" size="lg" reduceMotion={reduceMotion} />

        {/* Deretan 5 Bintang Emas Apresiasi */}
        <div className="flex items-center justify-center gap-2 md:gap-3 my-6">
          {questions.map((_, idx) => (
            <motion.div
              key={idx}
              initial={reduceMotion ? {} : { scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: reduceMotion ? 0 : idx * 0.1, type: 'spring' }}
            >
              <Star className="w-10 h-10 md:w-14 md:h-14 text-amber-400 fill-amber-400 drop-shadow" />
            </motion.div>
          ))}
        </div>

        <h2 className={`text-4xl md:text-5xl font-black mb-3 ${theme.headingText}`}>
          Hore! Kamu Hebat Sekali!
        </h2>

        <p className={`text-xl md:text-2xl font-bold max-w-xl mb-8 ${theme.subText}`}>
          Kamu sudah berhasil menebak semua gambar bersama Penggo!
        </p>

        {/* 2 Tombol Besar Ramah Layar Sentuh */}
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg">
          <button
            onClick={handleRestartGame}
            className="flex-1 py-4 px-6 rounded-2xl font-extrabold text-xl flex items-center justify-center gap-3 cursor-pointer bg-amber-400 hover:bg-amber-500 text-slate-900 border-b-4 border-amber-600 active:border-b-0 active:translate-y-1"
          >
            <RotateCcw className="w-6 h-6" />
            <span>Main Lagi</span>
          </button>

          <button
            onClick={onBackToDashboard}
            className={`flex-1 py-4 px-6 rounded-2xl font-extrabold text-xl flex items-center justify-center gap-3 cursor-pointer ${theme.primaryBtn}`}
          >
            <Home className="w-6 h-6" />
            <span>Beranda</span>
          </button>
        </div>
      </motion.div>
    )
  }

  // =========================================================
  // TAMPILAN 2: ARENA MINI-GAME TEBAK GAMBAR
  // =========================================================
  const penggoMood =
    roundStatus === 'correct'
      ? 'cheering'
      : roundStatus === 'wrong'
      ? 'encouraging'
      : 'happy'

  return (
    <div className="space-y-6">
      {/* Bar Progres Bintang di Atas */}
      <div className={`${theme.cardBg} border-2 ${theme.cardBorder} rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4`}>
        <span className={`text-lg md:text-xl font-black ${theme.headingText}`}>
          Soal {currentIndex + 1} dari {questions.length}
        </span>

        <div className="flex items-center gap-2">
          {questions.map((_, idx) => {
            const isCompleted = idx < currentIndex || (idx === currentIndex && roundStatus === 'correct')
            const isCurrent = idx === currentIndex && roundStatus !== 'correct'

            return (
              <div
                key={idx}
                className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all ${
                  isCompleted
                    ? 'bg-amber-400 border-amber-500 text-white'
                    : isCurrent
                    ? 'border-sky-500 bg-sky-50 text-sky-600 font-black'
                    : 'border-slate-200 bg-slate-100 text-slate-400'
                }`}
              >
                {isCompleted ? (
                  <Star className="w-5 h-5 fill-white text-white" />
                ) : (
                  <span className="text-sm font-black">{idx + 1}</span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Kotak Instruksi Utama & Maskot Penggo */}
      <div className={`${theme.cardBg} border-4 ${theme.cardBorder} rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm`}>
        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <PenggoMascot mood={penggoMood} size="sm" reduceMotion={reduceMotion} />

          <div>
            {roundStatus === 'correct' ? (
              <>
                <span className="inline-block bg-emerald-100 text-emerald-800 border border-emerald-300 text-sm font-extrabold px-3 py-1 rounded-full mb-2">
                  🎉 Jawaban Benar!
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-emerald-700">
                  Hebat! Ini gambar {currentQuestion.target.name}!
                </h2>
              </>
            ) : roundStatus === 'wrong' ? (
              <>
                <span className="inline-block bg-amber-100 text-amber-800 border border-amber-300 text-sm font-extrabold px-3 py-1 rounded-full mb-2">
                  💪 Yuk Coba Lagi
                </span>
                <h2 className={`text-2xl md:text-4xl font-black ${theme.headingText}`}>
                  Sentuh gambar: <span className={theme.accentText}>{currentQuestion.target.name.toUpperCase()}</span>
                </h2>
              </>
            ) : (
              <>
                <p className={`text-base md:text-lg font-extrabold mb-1 ${theme.subText}`}>
                  Pertanyaan Penggo:
                </p>
                <h2 className={`text-3xl md:text-4xl font-black ${theme.headingText}`}>
                  Sentuh gambar: <span className={theme.accentText}>{currentQuestion.target.name.toUpperCase()}</span>
                </h2>
                {visualFeedbackHeavy && (
                  <p className="text-xl font-black tracking-widest text-sky-800 mt-1">
                    ({currentQuestion.target.syllables})
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        {/* Tombol Putar Ulang Suara Soal ATAU Tombol Lanjut */}
        {roundStatus === 'correct' ? (
          <motion.button
            initial={reduceMotion ? {} : { scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={handleNextQuestion}
            className="w-full md:w-auto px-8 py-4 rounded-2xl font-extrabold text-xl flex items-center justify-center gap-3 cursor-pointer bg-emerald-500 hover:bg-emerald-600 text-white border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 shadow-md"
          >
            <span>{currentIndex + 1 < questions.length ? 'Soal Berikutnya' : 'Lihat Hasil'}</span>
            <ArrowRight className="w-7 h-7" />
          </motion.button>
        ) : (
          <button
            onClick={() =>
              speakText(`Sentuh gambar ${currentQuestion.target.name}!`, {
                isSoundOn,
                rate: speechRate,
              })
            }
            className={`w-full md:w-auto px-6 py-4 rounded-2xl font-extrabold text-lg flex items-center justify-center gap-2.5 cursor-pointer ${theme.primaryBtn}`}
          >
            <Volume2 className="w-6 h-6" />
            <span>Dengarkan Soal</span>
          </button>
        )}
      </div>

      {/* 3 Kartu Pilihan Besar Ramah Layar Sentuh Smart TV */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6">
        {currentQuestion.options.map((option) => {
          const isTarget = option.id === currentQuestion.target.id
          const isEliminated = wrongIds.includes(option.id)
          const isSolvedTarget = roundStatus === 'correct' && isTarget

          return (
            <motion.button
              key={`${currentIndex}-${option.id}`}
              onClick={() => handlePickOption(option)}
              disabled={isEliminated || roundStatus === 'correct'}
              whileTap={reduceMotion || isEliminated || roundStatus === 'correct' ? {} : { scale: 0.95 }}
              animate={
                isSolvedTarget && !reduceMotion
                  ? { scale: [1, 1.05, 1] }
                  : {}
              }
              className={`relative rounded-3xl p-8 flex flex-col items-center justify-center text-center transition-all focus:outline-none ${
                isSolvedTarget
                  ? 'bg-emerald-50 border-4 border-emerald-500 ring-4 ring-emerald-200 shadow-xl'
                  : isEliminated
                  ? `${theme.cardBg} border-4 border-slate-200 opacity-35 cursor-not-allowed`
                  : `${theme.cardBg} border-4 ${theme.cardBorder} shadow-md hover:shadow-xl cursor-pointer`
              }`}
            >
              {/* Ikon Centang Hijau Besar Saat Benar */}
              {isSolvedTarget && (
                <div className="absolute top-4 right-4 bg-emerald-500 text-white rounded-full p-1.5 shadow">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
              )}

              <div
                className={`w-36 h-36 md:w-44 md:h-44 rounded-3xl ${option.cardTint} flex items-center justify-center text-8xl md:text-9xl mb-4 select-none`}
              >
                {option.emoji}
              </div>

              {/* Tampilkan nama hewan secara jelas setelah dijawab benar (atau selalu tampil di Mode Tunarungu sebagai petunjuk baca) */}
              {(isSolvedTarget || visualFeedbackHeavy) && (
                <span className={`text-2xl md:text-3xl font-black ${isSolvedTarget ? 'text-emerald-800' : theme.headingText}`}>
                  {option.name}
                </span>
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}