import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Music, ArrowLeft, Lock } from 'lucide-react';
import { JOURNEY_STEPS } from '../data/birthdayContent';
import { useJourney } from '../context/JourneyContext';
import { useAudio } from '../context/AudioContext';

export default function JourneyLayout({
  currentStep,
  backgroundClass = 'bg-gradient-to-br from-[#FFD6E7] via-[#FFF8F0] to-[#E6DDF8]',
  children,
}) {
  const navigate = useNavigate();
  const { unlockedStep, isStepUnlocked } = useJourney();
  const { isPlaying, sfxEnabled, toggleMusic, toggleSfx, playPop } = useAudio();

  const prevStep = currentStep > 1 ? JOURNEY_STEPS[currentStep - 2] : null;

  const handleStepClick = (stepItem) => {
    if (!isStepUnlocked(stepItem.step)) return;
    playPop();
    navigate(stepItem.path);
  };

  const handlePrevClick = () => {
    if (!prevStep) return;
    playPop();
    navigate(prevStep.path);
  };

  return (
    <div
      className={`min-h-screen w-full relative overflow-x-hidden paper-texture ${backgroundClass} transition-colors duration-700`}
    >
      {/* Top Navigation & Progress Header */}
      <header className="sticky top-0 z-40 px-3 sm:px-6 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2 rounded-full bg-white/75 backdrop-blur-md border border-white/80 shadow-[0_8px_30px_rgba(61,44,53,0.06)] px-3 sm:px-5 py-2">
          {/* Left: Previous button or Brand */}
          <div className="flex items-center gap-2 min-w-[80px]">
            {prevStep ? (
              <button
                type="button"
                onClick={handlePrevClick}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#5C4451] hover:text-[#3D2C35] bg-[#FCE4EC]/70 hover:bg-[#FFD6E7] px-3 py-1.5 rounded-full transition cursor-pointer"
                aria-label={`Go back to ${prevStep.label}`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Previous</span>
              </button>
            ) : (
              <span className="text-xs sm:text-sm font-handwriting font-bold text-[#9B6B82] pl-1">
                For You 🎀
              </span>
            )}
          </div>

          {/* Center: Five-Step Progress Indicator */}
          <nav
            aria-label="Birthday Journey Chapters"
            className="flex items-center gap-1 sm:gap-2"
          >
            {JOURNEY_STEPS.map((item, index) => {
              const unlocked = isStepUnlocked(item.step);
              const active = item.step === currentStep;
              const completed = item.step < unlockedStep;

              return (
                <div key={item.step} className="flex items-center">
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => handleStepClick(item)}
                    title={
                      unlocked
                        ? `${item.short}. ${item.label}`
                        : `Complete previous chapter to unlock ${item.label}`
                    }
                    className={`relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#3D2C35] text-white shadow-sm scale-105 cursor-default'
                        : unlocked
                          ? 'bg-[#FFF8F0] text-[#5C4451] hover:bg-[#FFD6E7]/70 cursor-pointer border border-[#FFD6E7]'
                          : 'bg-white/40 text-[#B6A3AD] cursor-not-allowed'
                    }`}
                  >
                    <span>{unlocked ? item.icon : <Lock className="w-3 h-3 inline" />}</span>
                    <span className="hidden md:inline">{item.label}</span>
                    <span className="md:hidden">{item.short}</span>
                    {completed && !active && (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#E67E9F]"
                      />
                    )}
                  </button>
                  {index < JOURNEY_STEPS.length - 1 && (
                    <div
                      className={`w-2 sm:w-4 h-[2px] mx-0.5 rounded-full transition-colors ${
                        item.step < unlockedStep
                          ? 'bg-[#F4A9C4]'
                          : 'bg-[#E6DDF8]/70'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right: Music & Sound Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMusic}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                isPlaying
                  ? 'bg-[#FFD6E7] text-[#3D2C35] border-[#F4A9C4] shadow-sm'
                  : 'bg-white/80 text-[#6E5663] border-[#E6DDF8] hover:bg-[#FCE4EC]'
              }`}
              aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
              title={isPlaying ? 'Pause Music' : 'Play Gentle Music'}
            >
              <Music className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {isPlaying ? 'Playing' : 'Music'}
              </span>
              {isPlaying && (
                <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
                  <span className="w-[2px] bg-[#3D2C35] animate-pulse h-2 rounded-full" />
                  <span className="w-[2px] bg-[#3D2C35] animate-pulse h-3 rounded-full" />
                  <span className="w-[2px] bg-[#3D2C35] animate-pulse h-1.5 rounded-full" />
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={toggleSfx}
              className="p-1.5 rounded-full bg-white/80 text-[#6E5663] hover:bg-[#E6DDF8]/60 border border-[#E6DDF8] transition cursor-pointer"
              aria-label={sfxEnabled ? 'Mute interaction sounds' : 'Enable interaction sounds'}
              title={sfxEnabled ? 'Sound FX On' : 'Sound FX Off'}
            >
              {sfxEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 opacity-60" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Animated Page Content */}
      <motion.main
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -16, scale: 0.985 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-16"
      >
        {children}
      </motion.main>
    </div>
  );
}

