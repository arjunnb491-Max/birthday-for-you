import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Sparkles } from 'lucide-react';
import JourneyLayout from '../components/JourneyLayout';
import AmbientParticles from '../components/AmbientParticles';
import { PAGE_4_CONTENT } from '../data/birthdayContent';
import { useJourney } from '../context/JourneyContext';
import { useAudio } from '../context/AudioContext';

export default function Page4Letter() {
  const navigate = useNavigate();
  const { unlockStep } = useJourney();
  const { playEnvelope, playPop } = useAudio();

  const [isOpened, setIsOpened] = useState(false);
  const [typedLength, setTypedLength] = useState(0);

  const fullBodyText = useMemo(
    () => PAGE_4_CONTENT.letterParagraphs.join('\n\n'),
    []
  );

  const isTypingDone = typedLength >= fullBodyText.length;

  useEffect(() => {
    if (!isOpened || isTypingDone) return;
    const timer = window.setTimeout(() => {
      setTypedLength((prev) => Math.min(prev + 2, fullBodyText.length));
    }, 22);
    return () => window.clearTimeout(timer);
  }, [isOpened, typedLength, isTypingDone, fullBodyText.length]);

  const handleOpenEnvelope = () => {
    if (isOpened) return;
    playEnvelope();
    setIsOpened(true);
    unlockStep(5);
  };

  const handleShowAll = () => {
    playPop();
    setTypedLength(fullBodyText.length);
  };

  const handleNext = () => {
    unlockStep(5);
    playPop();
    navigate('/finale');
  };

  const visibleText = fullBodyText.slice(0, typedLength);

  return (
    <JourneyLayout
      currentStep={4}
      backgroundClass="bg-gradient-to-b from-[#FFF8F0] via-[#FFF8F0] to-[#FFD6E7]/55"
    >
      <AmbientParticles />

      {/* Header */}
      <section className="text-center pt-4 pb-8">
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/90 border border-[#FFD6E7] text-xs font-semibold text-[#875B70] shadow-sm">
          <Mail className="w-3.5 h-3.5 text-[#E86B9A]" />
          {PAGE_4_CONTENT.badge}
        </span>

        <h1 className="mt-4 font-serif-display text-3xl sm:text-5xl font-bold text-[#3D2C35]">
          {PAGE_4_CONTENT.heading}
        </h1>
      </section>

      {/* Envelope & Letter Stage */}
      <section className="max-w-2xl mx-auto flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -20 }}
              transition={{ duration: 0.45 }}
              className="w-full max-w-md flex flex-col items-center py-6"
            >
              {/* Closed Envelope Graphic */}
              <motion.div
                whileHover={{ y: -6, rotate: [-0.5, 0.5, 0] }}
                onClick={handleOpenEnvelope}
                className="relative w-full aspect-[1.48/1] bg-gradient-to-br from-[#FFFDF9] to-[#FCE4EC] rounded-2xl border-2 border-[#F8BBD0] shadow-[0_20px_45px_rgba(232,107,154,0.18)] overflow-hidden cursor-pointer flex items-center justify-center"
              >
                {/* Top Envelope Flap Triangle */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-[#FFD6E7] to-[#FCE4EC] border-b border-[#F4A9C4]/60"
                  style={{
                    clipPath: 'polygon(0 0, 50% 92%, 100% 0)',
                  }}
                />

                {/* Wax Heart Seal */}
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-[#F06292] to-[#D81B60] shadow-lg border-4 border-[#FFD6E7] flex items-center justify-center text-2xl"
                >
                  ❤️
                </motion.div>

                {/* Envelope Label */}
                <p className="absolute bottom-4 font-handwriting text-2xl text-[#6E495B]">
                  {PAGE_4_CONTENT.envelopeLabel}
                </p>
              </motion.div>

              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#3D2C35] text-white font-semibold text-base shadow-[0_12px_28px_rgba(61,44,53,0.2)] hover:bg-[#543D49] hover:scale-[1.03] transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#FFD6E7]" />
                <span>{PAGE_4_CONTENT.openButton}</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="w-full bg-[#FFFDF9] rounded-3xl p-6 sm:p-10 border-2 border-[#FFD6E7] shadow-[0_24px_60px_rgba(61,44,53,0.1)] relative"
            >
              {/* Decorative top corner stickers */}
              <span
                aria-hidden="true"
                className="absolute -top-4 -left-3 text-3xl -rotate-12 select-none"
              >
                🎀
              </span>
              <span
                aria-hidden="true"
                className="absolute -top-4 -right-3 text-3xl rotate-12 select-none"
              >
                💌
              </span>

              <div className="letter-lines min-h-[280px] pb-2">
                <p className="font-handwriting text-3xl font-bold text-[#C95A85] mb-4">
                  {PAGE_4_CONTENT.letterSalutation}
                </p>

                <div className="whitespace-pre-line text-[15px] sm:text-base text-[#4A3640] leading-[32px] font-medium">
                  {visibleText}
                  {!isTypingDone && (
                    <span className="inline-block w-0.5 h-5 bg-[#E86B9A] ml-0.5 align-middle animate-pulse" />
                  )}
                </div>

                {isTypingDone && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mt-6 whitespace-pre-line font-handwriting text-3xl text-[#3D2C35] text-right"
                  >
                    {PAGE_4_CONTENT.letterSignOff}
                  </motion.p>
                )}
              </div>

              {!isTypingDone && (
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleShowAll}
                    className="text-xs font-semibold text-[#9B6B82] hover:text-[#3D2C35] underline underline-offset-4 cursor-pointer"
                  >
                    Show full letter
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Bottom CTA */}
      {isOpened && (
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-12 text-center bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-white shadow-sm max-w-2xl mx-auto"
        >
          <p className="font-handwriting text-2xl sm:text-3xl text-[#5C4451]">
            {PAGE_4_CONTENT.bottomPrompt}
          </p>

          <button
            type="button"
            onClick={handleNext}
            className="mt-5 inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#3D2C35] text-white font-semibold text-sm sm:text-base shadow-[0_10px_24px_rgba(61,44,53,0.2)] hover:bg-[#543D49] hover:scale-[1.03] transition-all cursor-pointer"
          >
            <span>{PAGE_4_CONTENT.nextButton}</span>
          </button>
        </motion.section>
      )}
    </JourneyLayout>
  );
}

