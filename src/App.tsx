import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

interface Ripple {
  id: number
  x: number
  y: number
}

function DigitButton({ digit, index }: { digit: number; index: number }) {
  const [ripples, setRipples] = useState<Ripple[]>([])
  const [isPressed, setIsPressed] = useState(false)

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const rect = e.currentTarget.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const id = Date.now()
      setRipples((prev) => [...prev, { id, x, y }])
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id))
      }, 600)
    },
    []
  )

  // Color mapping for each digit - subtle, sophisticated palette
  const colorMap: Record<number, { bg: string; hover: string; text: string; ring: string }> = {
    0: { bg: 'bg-slate-50', hover: 'hover:bg-slate-100', text: 'text-slate-800', ring: 'ring-slate-300' },
    1: { bg: 'bg-indigo-50', hover: 'hover:bg-indigo-100', text: 'text-indigo-900', ring: 'ring-indigo-300' },
    2: { bg: 'bg-violet-50', hover: 'hover:bg-violet-100', text: 'text-violet-900', ring: 'ring-violet-300' },
    3: { bg: 'bg-purple-50', hover: 'hover:bg-purple-100', text: 'text-purple-900', ring: 'ring-purple-300' },
    4: { bg: 'bg-fuchsia-50', hover: 'hover:bg-fuchsia-100', text: 'text-fuchsia-900', ring: 'ring-fuchsia-300' },
    5: { bg: 'bg-pink-50', hover: 'hover:bg-pink-100', text: 'text-pink-900', ring: 'ring-pink-300' },
    6: { bg: 'bg-rose-50', hover: 'hover:bg-rose-100', text: 'text-rose-900', ring: 'ring-rose-300' },
    7: { bg: 'bg-teal-50', hover: 'hover:bg-teal-100', text: 'text-teal-900', ring: 'ring-teal-300' },
    8: { bg: 'bg-cyan-50', hover: 'hover:bg-cyan-100', text: 'text-cyan-900', ring: 'ring-cyan-300' },
    9: { bg: 'bg-amber-50', hover: 'hover:bg-amber-100', text: 'text-amber-900', ring: 'ring-amber-300' },
  }

  const colors = colorMap[digit]

  return (
    <motion.button
      initial={{ opacity: 0, y: 30, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        scale: 1.08,
        boxShadow: '0 20px 40px -12px rgba(0,0,0,0.12)',
      }}
      whileTap={{ scale: 0.95 }}
      onAnimationComplete={() => setIsPressed(false)}
      onClick={handleClick}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      className={`
        relative overflow-hidden
        ${colors.bg} ${colors.hover} ${colors.text}
        aspect-square w-full
        rounded-3xl
        border border-white/60
        shadow-[0_2px_16px_-4px_rgba(0,0,0,0.08)]
        backdrop-blur-sm
        transition-shadow duration-300
        cursor-pointer select-none
        focus:outline-none focus-visible:ring-2 ${colors.ring} focus-visible:ring-offset-2
        active:shadow-[0_1px_4px_rgba(0,0,0,0.06)]
        ${isPressed ? 'shadow-[0_1px_4px_rgba(0,0,0,0.06)]' : ''}
      `
      }
      aria-label={`الرقم ${digit}`}
    >
      {/* Ripple effect */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ scale: 0, opacity: 0.4 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute rounded-full bg-current/20 pointer-events-none"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: 20,
              height: 20,
              marginLeft: -10,
              marginTop: -10,
            }}
          />
        ))}
      </AnimatePresence>

      {/* Digit character */}
      <span
        className="relative z-10 font-[family-name:var(--font-grotesk)] font-bold leading-none
          text-[clamp(2rem,8vw,4.5rem)]
          tracking-tight"
      >
        {digit}
      </span>
    </motion.button>
  )
}

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 sm:mb-14 lg:mb-16 text-center"
      >
        <h1
          className="font-[family-name:var(--font-cairo)] font-black text-[clamp(2rem,6vw,3.5rem)]
            leading-tight tracking-tight
            bg-gradient-to-l from-[#1a1a2e] via-[#4a4a5e] to-[#1a1a2e]
            bg-[length:200%_auto]
            text-transparent bg-clip-text"
          style={{ animation: 'title-shimmer 6s linear infinite' }}
        >
          اختبار الأرقام
        </h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 h-[3px] w-24 mx-auto rounded-full
            bg-gradient-to-l from-transparent via-[#4a4a5e] to-transparent"
        />
      </motion.header>

      {/* Digit Grid */}
      <main className="w-full max-w-lg sm:max-w-xl lg:max-w-2xl">
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 lg:gap-5"
          role="group"
          aria-label="أرقام من 0 إلى 9"
        >
          {digits.map((digit, index) => (
            <DigitButton key={digit} digit={digit} index={index} />
          ))}
        </div>
      </main>

      {/* Subtle footer decoration */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="mt-12 sm:mt-16"
      >
        <div className="flex items-center gap-2">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, delay: 1.2 + i * 0.1 }}
              className="w-1.5 h-1.5 rounded-full bg-[#d4d0e8]"
            />
          ))}
        </div>
      </motion.footer>
    </div>
  )
}

export default App
