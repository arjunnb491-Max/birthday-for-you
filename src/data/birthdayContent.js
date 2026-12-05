// ============================================================================
// EDITABLE BIRTHDAY CONTENT
// Customize all headings, memories, captions, letter text, and secrets here!
// ============================================================================

export const JOURNEY_STEPS = [
  { step: 1, path: '/', label: 'The Gift', short: 'I', icon: '🎀' },
  { step: 2, path: '/our-world', label: 'Our World', short: 'II', icon: '💗' },
  { step: 3, path: '/memories', label: 'Memories', short: 'III', icon: '📸' },
  { step: 4, path: '/letter', label: 'The Letter', short: 'IV', icon: '💌' },
  { step: 5, path: '/finale', label: 'Celebration', short: 'V', icon: '🎂' },
];

export const PAGE_1_CONTENT = {
  badge: 'Chapter I • A Little Surprise',
  heading: 'Heyyy, Birthday Girl! ❤️',
  subtitle: 'Someone has prepared a little surprise for you...',
  giftHint: 'Tap the gift box to unwrap your birthday journey',
  openingText: 'Unwrapping your surprise...',
};

export const PAGE_2_CONTENT = {
  badge: 'Chapter II • Our Little World',
  heading: 'Some People Just Make Life Better...',
  intro:
    'Before we dive into photos and feelings, here is a little corner dedicated to our chaos, inside jokes, and favorite moments. Tap each card to reveal a hidden note!',
  cards: [
    {
      id: 'funny-moment',
      tag: 'Funny Moment 😂',
      sticker: '✨',
      frontTitle: 'That One Time We Couldn’t Stop Laughing',
      frontSubtitle: 'Tap to reveal our chaos',
      hiddenMessage:
        '[Placeholder: Add that ridiculous moment where we laughed until we couldn’t breathe over something completely normal.]',
      accent: '#FFD6E7',
    },
    {
      id: 'inside-joke',
      tag: 'Inside Joke 🤫',
      sticker: '🧋',
      frontTitle: 'Our Secret Code Phrase',
      frontSubtitle: 'Only we understand this',
      hiddenMessage:
        '[Placeholder: Write your favorite inside joke or random word that instantly makes both of you burst out laughing.]',
      accent: '#E6DDF8',
    },
    {
      id: 'random-convo',
      tag: 'Random 2 AM Talk 🌙',
      sticker: '💭',
      frontTitle: 'Deep Talks & Unhinged Tangents',
      frontSubtitle: 'Tap to peek inside',
      hiddenMessage:
        '[Placeholder: Remember how our conversations go from life advice to completely chaotic theories in 30 seconds? Never change.]',
      accent: '#FFE5D0',
    },
    {
      id: 'cute-memory',
      tag: 'Cute Memory 💗',
      sticker: '🌸',
      frontTitle: 'My Favorite Comfort Moment',
      frontSubtitle: 'Tap to open',
      hiddenMessage:
        '[Placeholder: Add a sweet, comforting memory—a spontaneous hangout, a coffee run, or a moment you felt truly understood.]',
      accent: '#FCE4EC',
    },
    {
      id: 'unforgettable',
      tag: 'Unforgettable Day 🌟',
      sticker: '🎀',
      frontTitle: 'Core Memory Unlocked',
      frontSubtitle: 'Tap to remember',
      hiddenMessage:
        '[Placeholder: Describe an unforgettable adventure, trip, or celebration you never want to forget.]',
      accent: '#FFD6E7',
    },
    {
      id: 'bestie-superpower',
      tag: 'Bestie Energy ⚡',
      sticker: '🦋',
      frontTitle: 'Why You’re Irreplaceable',
      frontSubtitle: 'Tap for the truth',
      hiddenMessage:
        '[Placeholder: Add something you adore about her—her laugh, her kindness, or how she always shows up when it matters.]',
      accent: '#E6DDF8',
    },
  ],
  timelineHeading: 'Our Friendship Timeline',
  timelineSubheading: 'A few chapters that brought us here (editable milestones)',
  timeline: [
    {
      era: 'Chapter 01',
      title: 'Where It All Started',
      description:
        '[Placeholder: Add when/how you first met and your first impression of each other!]',
      emoji: '🌱',
    },
    {
      era: 'Chapter 02',
      title: 'The Era of Pure Chaos',
      description:
        '[Placeholder: Add the phase when you became inseparable and started making questionable—but iconic—decisions together.]',
      emoji: '🎀',
    },
    {
      era: 'Chapter 03',
      title: 'Through Thick & Thin',
      description:
        '[Placeholder: Add a moment where you supported each other and realized this friendship is for life.]',
      emoji: '💗',
    },
    {
      era: 'Today',
      title: 'Celebrating You!',
      description:
        'Another year older, wiser (debatable), and still my favorite person to do absolutely nothing with.',
      emoji: '🎂',
    },
  ],
  bottomPrompt: "Okay, enough about our chaos... Let's look at some memories!",
  nextButton: 'Relive Our Memories →',
};

export const PAGE_3_CONTENT = {
  badge: 'Chapter III • Frozen In Time',
  heading: '11 Pictures, A Million Memories.',
  subtitle:
    'Every polaroid holds a moment I never want to lose. Click any photo to see it up close.',
  photos: [
    {
      id: 1,
      src: '/images/photo1.jpg',
      caption: 'Memory #1 • Purest smiles ✨',
      note: '[Placeholder: Add the story behind Photo 1!]',
      rotate: -3.5,
      tapeColor: 'rgba(255, 214, 231, 0.85)',
      sticker: '💗',
    },
    {
      id: 2,
      src: '/images/photo2.jpg',
      caption: 'Memory #2 • Main character energy',
      note: '[Placeholder: Add the story behind Photo 2!]',
      rotate: 2.8,
      tapeColor: 'rgba(230, 221, 248, 0.88)',
      sticker: '✨',
    },
    {
      id: 3,
      src: '/images/photo3.jpg',
      caption: 'Memory #3 • Caught in the moment',
      note: '[Placeholder: Add the story behind Photo 3!]',
      rotate: -2,
      tapeColor: 'rgba(255, 229, 208, 0.88)',
      sticker: '🌸',
    },
    {
      id: 4,
      src: '/images/photo4.jpg',
      caption: 'Memory #4 • Bestie chaos',
      note: '[Placeholder: Add the story behind Photo 4!]',
      rotate: 4,
      tapeColor: 'rgba(252, 228, 236, 0.9)',
      sticker: '🎀',
    },
    {
      id: 5,
      src: '/images/photo5.jpg',
      caption: 'Memory #5 • Golden hour vibes',
      note: '[Placeholder: Add the story behind Photo 5!]',
      rotate: -4.2,
      tapeColor: 'rgba(230, 221, 248, 0.85)',
      sticker: '🦋',
    },
    {
      id: 6,
      src: '/images/photo6.jpg',
      caption: 'Memory #6 • Unforgettable day',
      note: '[Placeholder: Add the story behind Photo 6!]',
      rotate: 2.2,
      tapeColor: 'rgba(255, 214, 231, 0.85)',
      sticker: '💫',
    },
    {
      id: 7,
      src: '/images/photo7.jpg',
      caption: 'Memory #7 • Just us being us',
      note: '[Placeholder: Add the story behind Photo 7!]',
      rotate: -1.8,
      tapeColor: 'rgba(255, 229, 208, 0.88)',
      sticker: '🌷',
    },
    {
      id: 8,
      src: '/images/photo8.jpg',
      caption: 'Memory #8 • Core memory unlocked',
      note: '[Placeholder: Add the story behind Photo 8!]',
      rotate: 3.5,
      tapeColor: 'rgba(255, 214, 231, 0.88)',
      sticker: '🍓',
    },
    {
      id: 9,
      src: '/images/photo9.jpg',
      caption: 'Memory #9 • Forever favorite',
      note: '[Placeholder: Add the story behind Photo 9!]',
      rotate: -3,
      tapeColor: 'rgba(230, 221, 248, 0.85)',
      sticker: '💖',
    },
    {
      id: 10,
      src: '/images/photo10.jpg',
      caption: 'Memory #10 • Always laughing',
      note: '[Placeholder: Add the story behind Photo 10!]',
      rotate: 2.5,
      tapeColor: 'rgba(252, 228, 236, 0.9)',
      sticker: '☁️',
    },
    {
      id: 11,
      src: '/images/photo11.jpg',
      caption: 'Memory #11 • To many more!',
      note: '[Placeholder: Add the story behind Photo 11!]',
      rotate: -2.4,
      tapeColor: 'rgba(255, 229, 208, 0.9)',
      sticker: '🎂',
    },
  ],
  bottomPrompt:
    "Every picture has a story, but there's something I've been wanting to tell you...",
  nextButton: 'Read My Letter 💌',
};

export const PAGE_4_CONTENT = {
  badge: 'Chapter IV • Words From My Heart',
  heading: 'A Little Something From Me To You.',
  envelopeLabel: 'For My Best Friend ❤️',
  openButton: 'Open Your Letter',
  letterSalutation: 'Dear Birthday Girl,',
  letterParagraphs: [
    "Happy Birthday to the person who turns ordinary days into my favorite memories. I wanted to make something special for you today because a regular text message just wasn't enough for someone who means this much to me.",
    "Thank you for being my safe space, my unpaid therapist, and my favorite partner-in-crime. Whether we are laughing over [Placeholder: insert inside joke] or having late-night talks about everything and nothing, life is simply brighter with you in it.",
    "I am endlessly grateful for your kindness, your chaotic energy, and the way you always show up. You deserve every ounce of joy, love, and success coming your way this year.",
    "No matter where life takes us next, I'll always be cheering the loudest for you. Here's to another year of unforgettable adventures together!",
  ],
  letterSignOff: 'With all my love,\nYour Best Friend ❤️',
  bottomPrompt: "There's just one last surprise waiting for you...",
  nextButton: "Let's Celebrate! 🎂",
};

export const PAGE_5_CONTENT = {
  badge: 'Chapter V • The Grand Finale',
  heading: 'HAPPIEST BIRTHDAY TO YOUUU! ❤️',
  cakeInstruction: 'Make a wish and tap the candles to blow them out ✨',
  wishGrantedMessage:
    'May your life always be filled with happiness, laughter, success, and endless beautiful memories.',
  secretButton: 'One More Secret...',
  secretTitle: 'Just Between Us 🤫❤️',
  secretMessage:
    '[Placeholder: Write your final secret personal message here—something heartfelt, funny, or a promise for your next adventure together!]',
  replayButton: 'Replay Birthday Journey 🎀',
};

