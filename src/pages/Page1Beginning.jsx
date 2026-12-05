import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import JourneyLayout from '../components/JourneyLayout';
import AmbientParticles from '../components/AmbientParticles';
import { PAGE_1_CONTENT } from '../data/birthdayContent';
import { useJourney } from '../context/JourneyContext';
import { useAudio } from '../context/AudioContext';

const PAGE_1_PARTICLES = [
  { id: 1, symbol: '❤️', left: '8%', top: '20%', size: 'text-xl', delay: 0, dur: 5.5 },
  { id: 2, symbol: '⭐', left: '18%', top: '76%', size: 'text-lg', delay: 0.8, dur: 6.2 },
  { id: 3, symbol: '🩷', left: '84%', top: '22%', size: 'text-xl', delay: 0.4, dur: 5.8 },
  { id: 4, symbol: '✨', left: '88%', top: '72%', size: 'text-lg', delay: 1.4, dur: 5.0 },
  { id: 5, symbol: '🎀', left: '24%', top: '14%', size: 'text-lg', delay: 1.1, dur: 6.8 },
  { id: 6, symbol: '💫', left: '76%', top: '14%', size: 'text-base', delay: 1.9, dur: 6.0 },
  { id: 7, symbol: '🤍', left: '12%', top: '50%', size: 'text-base', delay: 0.6, dur: 7.0 },
  { id: 8, symbol: '🌟', left: '92%', top: '46%', size: 'text-base', delay: 2.0, dur: 5.4 },
];

export default function Page1Beginning() {
  const navigate = useNavigate();
  const { unlockStep } = useJourney();
  const { playGiftOpen } = useAudio();
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenGift = () => {
    if (isOpening) return;
    setIsOpening(true);
    playGiftOpen();
    unlockStep(2);

    window.setTimeout(() => {
      navigate('/our-world');
    }, 1050);
  };

  return (
    <JourneyLayout
      currentStep={1}
      backgroundClass="bg-gradient-to-br from-[#FFD6E7] via-[#FCE4EC] to-[#E6DDF8]"
    >
      <AmbientParticles items={PAGE_1_PARTICLES} />

      <section className="min-h-[calc(100vh-110px)] flex flex-col items-center justify-center text-center py-8 px-2">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/75 border border-white shadow-sm text-xs font-semibold tracking-wide text-[#7A5468] mb-5"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#E86B9A]" />
          <span>{PAGE_1_CONTENT.badge}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#3D2C35] tracking-tight leading-tight max-w-2xl"
        >
          {PAGE_1_CONTENT.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-4 text-base sm:text-lg text-[#6E5663] max-w-md font-medium"
        >
          {PAGE_1_CONTENT.subtitle}
        </motion.p>

        {/* Interactive Gift Box */}
        <div className="mt-10 sm:mt-12 relative flex flex-col items-center">
          {/* Soft glow behind gift */}
          <div
            aria-hidden="true"
            className="absolute -inset-8 rounded-full bg-white/45 blur-2xl pointer-events-none"
          />

          <motion.button
            type="button"
            onClick={handleOpenGift}
            disabled={isOpening}
            whileHover={!isOpening ? { scale: 1.05, y: -4 } : {}}
            whileTap={!isOpening ? { scale: 0.96 } : {}}
            animate={
              isOpening
                ? { scale: [1, 1.08, 1.02] }
                : { y: [0, -8, 0] }
            }
            transition={
              isOpening
                ? { duration: 0.45 }
                : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
            }
            className="relative z-10 cursor-pointer focus:outline-none group p-4"
            aria-label="Open your birthday gift"
          >
            {/* Bursting sparkles when opened */}
            <AnimatePresence>
              {isOpening && (
                <>
                  {['❤️', '✨', '🎀', '🌸', '💖', '⭐'].map((em, i) => {
                    const angle = (i * 60 * Math.PI) / 180;
                    return (
                      <motion.span
                        key={em + i}
                        initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                        animate={{
                          opacity: 0,
                          x: Math.cos(angle) * 95,
                          y: Math.sin(angle) * 95 - 30,
                          scale: 1.5,
                        }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                        className="absolute left-1/2 top-1/2 text-2xl pointer-events-none select-none"
                      >
                        {em}
                      </motion.span>
                    );
                  })}
                </>
              )}
            </AnimatePresence>

            <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex flex-col items-center justify-end">
              {/* Ribbon Bow */}
              <motion.div
                animate={
                  isOpening
                    ? { y: -65, rotate: -18, opacity: 0, scale: 1.2 }
                    : { scale: [1, 1.06, 1], rotate: [0, 2, -2, 0] }
                }
                transition={
                  isOpening
                    ? { duration: 0.55, ease: 'easeOut' }
                    : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                }
                className="relative z-30 -mb-3 flex items-center justify-center"
              >
                {/* Left bow loop */}
                <div className="w-10 h-7 rounded-full border-4 border-[#F06292] bg-[#FFD6E7] -rotate-12 -mr-2 shadow-sm" />
                {/* Center knot */}
                <div className="w-5 h-5 rounded-full bg-[#EC407A] z-10 shadow-sm border-2 border-[#FCE4EC]" />
                {/* Right bow loop */}
                <div className="w-10 h-7 rounded-full border-4 border-[#F06292] bg-[#FFD6E7] rotate-12 -ml-2 shadow-sm" />
              </motion.div>

              {/* Gift Lid */}
              <motion.div
                animate={
                  isOpening
                    ? { y: -56, x: 18, rotate: 22, opacity: 0.15 }
                    : { y: 0, rotate: 0 }
                }
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-20 w-44 sm:w-48 h-11 rounded-2xl bg-gradient-to-r from-[#FFF8F0] via-white to-[#FCE4EC] border-2 border-[#F8BBD0] shadow-md flex items-center justify-center"
              >
                {/* Horizontal lid ribbon */}
                <div className="w-8 h-full bg-gradient-to-b from-[#F48FB1] to-[#EC407A] shadow-inner" />
              </motion.div>

              {/* Gift Box Base */}
              <div className="relative z-10 w-40 sm:w-44 h-28 sm:h-32 -mt-1 rounded-b-3xl bg-gradient-to-b from-white to-[#FFF0F6] border-2 border-[#F8BBD0] shadow-[0_20px_40px_rgba(236,64,122,0.18)] flex items-center justify-center overflow-hidden">
                {/* Vertical ribbon */}
                <div className="w-8 h-full bg-gradient-to-b from-[#F48FB1] to-[#EC407A]" />
                {/* Cute polka dots */}
                <span className="absolute top-4 left-4 w-2.5 h-2.5 rounded-full bg-[#FFD6E7]" />
                <span className="absolute bottom-5 left-6 w-2 h-2 rounded-full bg-[#E6DDF8]" />
                <span className="absolute top-6 right-5 w-2 h-2 rounded-full bg-[#FFE5D0]" />
                <span className="absolute bottom-4 right-6 w-3 h-3 rounded-full bg-[#FFD6E7]" />
              </div>
            </div>
          </motion.button>

          <motion.p
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="mt-4 font-handwriting text-2xl sm:text-3xl text-[#7A4E63]"
          >
            {isOpening ? PAGE_1_CONTENT.openingText : PAGE_1_CONTENT.giftHint}
          </motion.p>
        </div>
      </section>
    </JourneyLayout>
  );
}

