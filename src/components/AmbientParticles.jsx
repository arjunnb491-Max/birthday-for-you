import { motion } from 'framer-motion';

const DEFAULT_PARTICLES = [
  { id: 1, symbol: '💗', left: '6%', top: '14%', size: 'text-lg', delay: 0, dur: 6 },
  { id: 2, symbol: '✨', left: '16%', top: '72%', size: 'text-base', delay: 1.2, dur: 5.5 },
  { id: 3, symbol: '🌸', left: '84%', top: '18%', size: 'text-lg', delay: 0.6, dur: 6.8 },
  { id: 4, symbol: '⭐', left: '90%', top: '66%', size: 'text-sm', delay: 1.8, dur: 5.2 },
  { id: 5, symbol: '🤍', left: '26%', top: '26%', size: 'text-sm', delay: 2.1, dur: 7.2 },
  { id: 6, symbol: '✨', left: '74%', top: '80%', size: 'text-lg', delay: 0.9, dur: 6.1 },
  { id: 7, symbol: '🎀', left: '48%', top: '10%', size: 'text-base', delay: 1.5, dur: 7.5 },
  { id: 8, symbol: '💫', left: '12%', top: '44%', size: 'text-base', delay: 2.4, dur: 5.8 },
  { id: 9, symbol: '🩷', left: '88%', top: '42%', size: 'text-base', delay: 0.4, dur: 6.4 },
];

export default function AmbientParticles({ items = DEFAULT_PARTICLES }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {items.map((p) => (
        <motion.span
          key={p.id}
          className={`absolute select-none opacity-45 ${p.size}`}
          style={{ left: p.left, top: p.top }}
          animate={{
            y: [0, -18, 0],
            x: [0, 6, -4, 0],
            rotate: [0, 8, -6, 0],
            opacity: [0.3, 0.65, 0.3],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {p.symbol}
        </motion.span>
      ))}
    </div>
  );
}

