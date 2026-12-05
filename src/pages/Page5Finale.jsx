import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, RotateCcw, Lock, Heart } from 'lucide-react';
import JourneyLayout from '../components/JourneyLayout';
import AmbientParticles from '../components/AmbientParticles';
import { PAGE_5_CONTENT } from '../data/birthdayContent';
import { useJourney } from '../context/JourneyContext';
import { useAudio } from '../context/AudioContext';

const BALLOONS = [
  { id: 1, color: '#FFD6E7', left: '6%', delay: 0, dur: 6.5 },
  { id: 2, color: '#E6DDF8', left: '16%', delay: 1.2, dur: 7.2 },
  { id: 3, color: '#FFE5D0', left: '82%', delay: 0.5, dur: 6.8 },
  { id: 4, color: '#FCE4EC', left: '91%', delay: 1.7, dur: 7.5 },
];

export default function Page5Finale() {
  const navigate = useNavigate();
  const { resetJourney } = useJourney();
  const { playCelebration, playPop } = useAudio();

  const [candlesLit, setCandlesLit] = useState(true);
  const [showSecret, setShowSecret] = useState(false);

  const fireConfetti = useCallback(() => {
    const colors = ['#FFD6E7', '#E6DDF8', '#FFE5D0', '#F06292', '#FFF8F0'];
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.58 },
      colors,
    });
    window.setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.65 },
        colors,
      });
    }, 260);
  }, []);

  const handleBlowCandles = () => {
    if (!candlesLit) {
      fireConfetti();
      playCelebration();
      return;
    }
    setCandlesLit(false);
    playCelebration();
    fireConfetti();
  };

  const handleToggleSecret = () => {
    playPop();
    setShowSecret((prev) => !prev);
  };

  const handleReplay = () => {
    playPop();
    resetJourney();
    navigate('/');
  };

  return (
    <JourneyLayout
      currentStep={5}
      backgroundClass="bg-gradient-to-br from-[#FFD6E7] via-[#FCE4EC] to-[#E6DDF8]"
    >
      <AmbientParticles />

      {/* Floating Pastel Balloons */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        {BALLOONS.map((b) => (
          <motion.div
            key={b.id}
            style={{ left: b.left }}
            initial={{ y: '88vh' }}
            animate={{ y: ['82vh', '16vh', '82vh'] }}
            transition={{
              duration: b.dur * 2.4,
              delay: b.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute flex flex-col items-center opacity-70"
          >
            <div
              className="w-11 h-14 rounded-full border border-white/80 shadow-md"
              style={{ backgroundColor: b.color }}
            />
            <div className="w-[1px] h-14 bg-[#C4A6B4]" />
          </motion.div>
        ))}
      </div>

      {/* Main Celebration Content */}
      <section className="text-center pt-4 pb-10 relative z-10">
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/85 border border-white text-xs font-semibold text-[#875B70] shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#E86B9A]" />
          {PAGE_5_CONTENT.badge}
        </span>

        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mt-5 font-serif-display text-3xl sm:text-5xl md:text-6xl font-bold text-[#3D2C35] tracking-tight"
        >
          {PAGE_5_CONTENT.heading}
        </motion.h1>

        <p className="mt-3 font-handwriting text-2xl sm:text-3xl text-[#6E495B]">
          {candlesLit
            ? PAGE_5_CONTENT.cakeInstruction
            : 'Make a wish! Tap the cake anytime for more confetti 🎉'}
        </p>

        {/* Interactive Birthday Cake */}
        <div className="mt-10 flex justify-center">
          <motion.button
            type="button"
            onClick={handleBlowCandles}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            aria-label={
              candlesLit
                ? 'Blow out the birthday candles'
                : 'Celebrate with more confetti'
            }
            className="relative pt-14 pb-4 px-6 cursor-pointer focus:outline-none group"
          >
            {/* 5 Candles */}
            <div className="flex items-end justify-center gap-4 sm:gap-5 relative z-20 -mb-2">
              {[0, 1, 2, 3, 4].map((c) => (
                <div key={c} className="flex flex-col items-center">
                  {/* Flame or Smoke */}
                  <div className="h-8 flex items-end justify-center">
                    <AnimatePresence mode="wait">
                      {candlesLit ? (
                        <motion.div
                          key="flame"
                          exit={{ opacity: 0, y: -12, scale: 0.2 }}
                          transition={{ duration: 0.3 }}
                          className="relative flex flex-col items-center"
                        >
                          <div className="w-4 h-6 rounded-full bg-gradient-to-t from-[#FF9800] via-[#FFD54F] to-[#FFF9C4] shadow-[0_0_16px_rgba(255,183,77,0.9)] animate-flicker" />
                        </motion.div>
                      ) : (
                        <motion.span
                          key="smoke"
                          initial={{ opacity: 0.8, y: 4, scale: 0.6 }}
                          animate={{ opacity: 0, y: -18, scale: 1.3 }}
                          transition={{ duration: 1.1 }}
                          className="text-xs text-[#9B8A93] select-none"
                        >
                          ☁️
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Candle Stick */}
                  <div className="w-3 h-11 rounded-t-md bg-gradient-to-b from-[#FCE4EC] to-[#F48FB1] border border-white shadow-sm" />
                </div>
              ))}
            </div>

            {/* Cake Top Layer */}
            <div className="relative z-10 w-52 sm:w-64 h-16 mx-auto rounded-t-3xl bg-gradient-to-b from-[#FFFDF9] to-[#FFE5D0] border-2 border-white shadow-md flex items-start justify-around overflow-hidden">
              {/* Pink Frosting Drips */}
              {[0, 1, 2, 3, 4, 5].map((drip) => (
                <div
                  key={drip}
                  className="w-7 h-5 rounded-b-full bg-[#FFD6E7]"
                />
              ))}
            </div>

            {/* Cake Bottom Layer */}
            <div className="relative z-10 w-64 sm:w-80 h-24 mx-auto -mt-1 rounded-2xl bg-gradient-to-b from-[#FFD6E7] to-[#F8BBD0] border-2 border-white shadow-[0_18px_38px_rgba(232,107,154,0.22)] flex items-center justify-center gap-3 overflow-hidden">
              <span className="text-xl">🍓</span>
              <span className="font-handwriting text-2xl sm:text-3xl font-bold text-[#3D2C35]">
                Happy Birthday!
              </span>
              <span className="text-xl">🍓</span>
            </div>

            {/* Cake Plate */}
            <div className="w-72 sm:w-96 h-4 mx-auto mt-1 rounded-full bg-white/90 shadow-md border border-[#FCE4EC]" />
          </motion.button>
        </div>

        {/* Hidden Birthday Wish Message (Revealed after blowing candles) */}
        <AnimatePresence>
          {!candlesLit && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 max-w-2xl mx-auto bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border-2 border-white shadow-[0_18px_45px_rgba(61,44,53,0.1)]"
            >
              <div className="flex justify-center mb-3">
                <Heart className="w-7 h-7 text-[#E86B9A] fill-[#E86B9A]" />
              </div>
              <p className="font-serif-display text-xl sm:text-2xl text-[#3D2C35] leading-relaxed">
                {PAGE_5_CONTENT.wishGrantedMessage}
              </p>

              {/* Secret Button */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleToggleSecret}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E6DDF8] hover:bg-[#D8CBF5] text-[#3D2C35] font-semibold text-sm shadow-sm transition cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>{PAGE_5_CONTENT.secretButton}</span>
                </button>

                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3D2C35] hover:bg-[#543D49] text-white font-semibold text-sm shadow-sm transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{PAGE_5_CONTENT.replayButton}</span>
                </button>
              </div>

              {/* Secret Personal Message */}
              <AnimatePresence>
                {showSecret && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: 20 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-[#FFF8F0] border border-[#FFD6E7] rounded-2xl p-5 text-left">
                      <p className="font-handwriting text-2xl font-bold text-[#C95A85]">
                        {PAGE_5_CONTENT.secretTitle}
                      </p>
                      <p className="mt-1.5 text-sm sm:text-base text-[#4A3640] leading-relaxed">
                        {PAGE_5_CONTENT.secretMessage}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </JourneyLayout>
  );
}

