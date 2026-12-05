import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Heart, ArrowRight } from 'lucide-react';
import JourneyLayout from '../components/JourneyLayout';
import AmbientParticles from '../components/AmbientParticles';
import { PAGE_2_CONTENT } from '../data/birthdayContent';
import { useJourney } from '../context/JourneyContext';
import { useAudio } from '../context/AudioContext';

export default function Page2OurWorld() {
  const navigate = useNavigate();
  const { unlockedStep, unlockStep } = useJourney();
  const { playPop } = useAudio();

  const [revealedIds, setRevealedIds] = useState([]);

  const toggleCard = (id) => {
    playPop();
    setRevealedIds((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      if (next.length >= 1) {
        unlockStep(3);
      }
      return next;
    });
  };

  const canProceed = unlockedStep >= 3 || revealedIds.length >= 1;

  const handleNext = () => {
    unlockStep(3);
    playPop();
    navigate('/memories');
  };

  return (
    <JourneyLayout
      currentStep={2}
      backgroundClass="bg-gradient-to-b from-[#FFF8F0] via-[#FCE4EC]/55 to-[#E6DDF8]/60"
    >
      <AmbientParticles />

      {/* Page Header */}
      <section className="text-center pt-4 pb-8">
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/85 border border-[#FFD6E7] text-xs font-semibold text-[#875B70] shadow-sm">
          <Heart className="w-3.5 h-3.5 text-[#E86B9A] fill-[#E86B9A]" />
          {PAGE_2_CONTENT.badge}
        </span>

        <h1 className="mt-4 font-serif-display text-3xl sm:text-5xl font-bold text-[#3D2C35] leading-tight">
          {PAGE_2_CONTENT.heading}
        </h1>

        <p className="mt-3 text-sm sm:text-base text-[#6E5663] max-w-xl mx-auto">
          {PAGE_2_CONTENT.intro}
        </p>

        <div className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#875B70] bg-white/70 px-3.5 py-1 rounded-full border border-[#E6DDF8]">
          <span>
            Revealed: {revealedIds.length} / {PAGE_2_CONTENT.cards.length} notes
          </span>
        </div>
      </section>

      {/* Interactive Reveal Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PAGE_2_CONTENT.cards.map((card, idx) => {
          const isRevealed = revealedIds.includes(card.id);
          return (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => toggleCard(card.id)}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="text-left rounded-3xl p-5 sm:p-6 bg-white/90 border border-white shadow-[0_12px_30px_rgba(61,44,53,0.06)] hover:shadow-[0_18px_36px_rgba(232,107,154,0.14)] transition-all cursor-pointer flex flex-col justify-between min-h-[205px] relative overflow-hidden"
            >
              {/* Pastel accent strip */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-2"
                style={{ backgroundColor: card.accent }}
              />

              <div>
                <div className="flex items-center justify-between gap-2 mt-1">
                  <span
                    className="inline-block text-xs font-bold px-3 py-1 rounded-full text-[#4D3642]"
                    style={{ backgroundColor: card.accent }}
                  >
                    {card.tag}
                  </span>
                  <span className="text-xl select-none">{card.sticker}</span>
                </div>

                <h2 className="mt-4 font-serif-display text-xl font-semibold text-[#3D2C35]">
                  {card.frontTitle}
                </h2>
              </div>

              <div className="mt-4">
                {!isRevealed ? (
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#9B6B82] bg-[#FFF8F0] px-3 py-2 rounded-2xl border border-dashed border-[#F4A9C4]">
                    <Sparkles className="w-3.5 h-3.5 text-[#E86B9A]" />
                    <span>{card.frontSubtitle}</span>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-[#5C4451] bg-[#FFF8F0] p-3.5 rounded-2xl border border-[#FFD6E7] leading-relaxed"
                  >
                    {card.hiddenMessage}
                  </motion.div>
                )}
              </div>
            </motion.button>
          );
        })}
      </section>

      {/* Friendship Timeline Section */}
      <section className="mt-16 max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#3D2C35]">
            {PAGE_2_CONTENT.timelineHeading}
          </h2>
          <p className="mt-2 text-sm text-[#6E5663]">
            {PAGE_2_CONTENT.timelineSubheading}
          </p>
        </div>

        <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-2.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:border-l-2 before:border-dashed before:border-[#F4A9C4]">
          {PAGE_2_CONTENT.timeline.map((item, index) => (
            <motion.div
              key={item.era}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative bg-white/90 rounded-3xl p-5 sm:p-6 border border-white shadow-[0_10px_28px_rgba(61,44,53,0.05)]"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[29px] sm:-left-[39px] top-6 w-7 h-7 rounded-full bg-[#FFD6E7] border-2 border-white shadow-sm flex items-center justify-center text-sm">
                {item.emoji}
              </div>

              <span className="font-handwriting text-xl font-bold text-[#C95A85]">
                {item.era}
              </span>
              <h3 className="font-serif-display text-xl font-semibold text-[#3D2C35] mt-0.5">
                {item.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#5C4451] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom Transition CTA */}
      <section className="mt-14 text-center bg-white/75 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-white shadow-sm max-w-2xl mx-auto">
        <p className="font-handwriting text-2xl sm:text-3xl text-[#5C4451]">
          {PAGE_2_CONTENT.bottomPrompt}
        </p>

        {!canProceed && (
          <p className="mt-2 text-xs text-[#9B6B82]">
            Tap at least one memory card above to unlock the next chapter ✨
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
          <span>{PAGE_2_CONTENT.nextButton}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </JourneyLayout>
  );
}

