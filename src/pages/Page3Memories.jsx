import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import JourneyLayout from '../components/JourneyLayout';
import AmbientParticles from '../components/AmbientParticles';
import { PAGE_3_CONTENT } from '../data/birthdayContent';
import { useJourney } from '../context/JourneyContext';
import { useAudio } from '../context/AudioContext';

export default function Page3Memories() {
  const navigate = useNavigate();
  const { unlockedStep, unlockStep } = useJourney();
  const { playPop } = useAudio();

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [hasViewedPhoto, setHasViewedPhoto] = useState(false);

  const photos = PAGE_3_CONTENT.photos;
  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  const openLightbox = (index) => {
    playPop();
    setSelectedIndex(index);
    setHasViewedPhoto(true);
    unlockStep(4);
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    playPop();
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length, playPop]);

  const showNext = useCallback(() => {
    playPop();
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length, playPop]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const canProceed = unlockedStep >= 4 || hasViewedPhoto;

  const handleNext = () => {
    unlockStep(4);
    playPop();
    navigate('/letter');
  };

  return (
    <JourneyLayout
      currentStep={3}
      backgroundClass="bg-gradient-to-b from-[#FFF8F0] via-[#FFE5D0]/45 to-[#FFD6E7]/50"
    >
      <AmbientParticles />

      {/* Header */}
      <section className="text-center pt-4 pb-10">
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/85 border border-[#FFE5D0] text-xs font-semibold text-[#875B70] shadow-sm">
          <Camera className="w-3.5 h-3.5 text-[#E86B9A]" />
          {PAGE_3_CONTENT.badge}
        </span>

        <h1 className="mt-4 font-serif-display text-3xl sm:text-5xl font-bold text-[#3D2C35]">
          {PAGE_3_CONTENT.heading}
        </h1>

        <p className="mt-3 text-sm sm:text-base text-[#6E5663] max-w-xl mx-auto">
          {PAGE_3_CONTENT.subtitle}
        </p>
      </section>

      {/* Organic Scrapbook Polaroid Layout (natural aspect ratio, zero cropping) */}
      <section className="columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-8 px-1 sm:px-2">
        {photos.map((photo, idx) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
            className="break-inside-avoid pt-4"
          >
            <motion.button
              type="button"
              onClick={() => openLightbox(idx)}
              style={{ rotate: `${photo.rotate}deg` }}
              whileHover={{
                rotate: 0,
                scale: 1.03,
                y: -6,
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="group relative w-full text-left bg-white p-3 sm:p-3.5 pb-6 rounded-[4px] shadow-[0_12px_28px_rgba(61,44,53,0.12)] hover:shadow-[0_20px_40px_rgba(61,44,53,0.18)] border border-[#F5EAE2] cursor-pointer focus:outline-none"
            >
              {/* Washi tape on top */}
              <div
                aria-hidden="true"
                className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 rounded-[2px] -rotate-2 z-20"
                style={{ backgroundColor: photo.tapeColor }}
              />

              {/* Sticker badge */}
              <span
                aria-hidden="true"
                className="absolute -bottom-2 -right-2 text-2xl drop-shadow-sm select-none group-hover:scale-125 transition-transform"
              >
                {photo.sticker}
              </span>

              {/* Uncropped photograph container */}
              <div className="w-full bg-[#FFF8F0] rounded-[2px] overflow-hidden border border-[#F3E9E2]">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  className="w-full h-auto block object-contain"
                />
              </div>

              {/* Handwritten Caption */}
              <div className="mt-3 px-1">
                <p className="font-handwriting text-2xl text-[#3D2C35] leading-snug">
                  {photo.caption}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#9B6B82] flex items-center gap-1 opacity-80 group-hover:opacity-100">
                  <Sparkles className="w-3 h-3" />
                  Tap to expand memory
                </p>
              </div>
            </motion.button>
          </motion.div>
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="mt-16 text-center bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-white shadow-sm max-w-2xl mx-auto">
        <p className="font-handwriting text-2xl sm:text-3xl text-[#5C4451]">
          {PAGE_3_CONTENT.bottomPrompt}
        </p>

        {!canProceed && (
          <p className="mt-2 text-xs text-[#9B6B82]">
            Tap any polaroid above to view a memory up close and unlock the letter 💌
          </p>
        )}

        <button
          type="button"
          onClick={handleNext}
          disabled={!canProceed}
          className={`mt-5 inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-all ${
            canProceed
              ? 'bg-[#3D2C35] text-white hover:bg-[#543D49] shadow-[0_10px_24px_rgba(61,44,53,0.2)] hover:scale-[1.03] cursor-pointer'
              : 'bg-[#E6DDF8]/70 text-[#9B8A93] cursor-not-allowed'
          }`}
        >
          <span>{PAGE_3_CONTENT.nextButton}</span>
        </button>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#2A1D24]/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#FFF8F0] rounded-3xl p-4 sm:p-6 shadow-2xl border border-white"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo"
                className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/90 hover:bg-[#FFD6E7] text-[#3D2C35] shadow-sm cursor-pointer transition"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image */}
              <div className="relative flex items-center justify-center bg-white rounded-2xl p-2 sm:p-3 border border-[#F2E5DC]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  className="max-h-[65vh] w-auto max-w-full object-contain rounded-xl"
                />
              </div>

              {/* Caption + Story Note + Navigation */}
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
                <div>
                  <h3 className="font-handwriting text-3xl text-[#3D2C35]">
                    {selectedPhoto.caption} {selectedPhoto.sticker}
                  </h3>
                  <p className="mt-1 text-sm text-[#6E5663]">
                    {selectedPhoto.note}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="p-2.5 rounded-full bg-white hover:bg-[#FFD6E7] border border-[#F2E5DC] text-[#3D2C35] cursor-pointer transition"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-xs font-semibold text-[#875B70] min-w-[44px] text-center">
                    {selectedIndex + 1} / {photos.length}
                  </span>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="p-2.5 rounded-full bg-white hover:bg-[#FFD6E7] border border-[#F2E5DC] text-[#3D2C35] cursor-pointer transition"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </JourneyLayout>
  );
}

