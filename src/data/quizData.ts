export interface QuizOption {
  emoji: string;
  text: string;
  personality: string;
}

export interface QuizQuestion {
  question: string;
  subtitle: string;
  options: QuizOption[];
}

export const questions: QuizQuestion[] = [
  {
    question: "A wild system update appears! What do you do?",
    subtitle: "Be honest... we won't judge 👀",
    options: [
      { emoji: "😴", text: "Click 'Remind me tomorrow' for 47 days straight", personality: "procrastinator" },
      { emoji: "🌙", text: "Schedule it for 3 AM like a responsible ghost", personality: "overnight" },
      { emoji: "⚡", text: "INSTALL NOW. I live for danger.", personality: "instant" },
      { emoji: "🫣", text: "Wait, my laptop updates?", personality: "oblivious" },
    ],
  },
  {
    question: "Your laptop says 'Restarting in 10 minutes.' You have unsaved work. React!",
    subtitle: "Tick tock... ⏰",
    options: [
      { emoji: "😱", text: "PANIC. Ctrl+S everything. Even the browser tabs.", personality: "instant" },
      { emoji: "🤷", text: "Meh. I'll deal with it after it reboots.", personality: "oblivious" },
      { emoji: "😤", text: "Postpone. Postpone. POSTPONE.", personality: "procrastinator" },
      { emoji: "🧘", text: "I already saved. I'm always prepared.", personality: "overnight" },
    ],
  },
  {
    question: "How does your laptop feel about you?",
    subtitle: "If it could talk... 💬",
    options: [
      { emoji: "💔", text: "\"Please... just let me update...\"", personality: "procrastinator" },
      { emoji: "🤝", text: "\"We have a nice routine going.\"", personality: "overnight" },
      { emoji: "🎢", text: "\"Every day is an adventure with this one.\"", personality: "instant" },
      { emoji: "👻", text: "\"I don't think they know I exist.\"", personality: "oblivious" },
    ],
  },
];

export interface Personality {
  title: string;
  emoji: string;
  description: string;
  tagline: string;
  color: string;
  tip: string;
}

export const personalities: Record<string, Personality> = {
  procrastinator: {
    title: "The Procrastinator",
    emoji: "😴",
    description: "You've clicked 'Remind me later' so many times, your laptop has given up asking nicely. Your update queue is older than some millennials.",
    tagline: "\"I'll update it tomorrow\" — You, since 2019",
    color: "quiz-orange",
    tip: "Pro tip: Your laptop is silently crying. Maybe let it update... just once?",
  },
  overnight: {
    title: "The Overnight Updater",
    emoji: "🌙",
    description: "You schedule updates like a responsible adult — at 3 AM when nobody's watching. Your laptop trusts you. Your IT department loves you.",
    tagline: "Responsible. Reliable. Slightly boring.",
    color: "quiz-teal",
    tip: "Pro tip: You're doing great. Seriously. We have nothing to add.",
  },
  instant: {
    title: "The Surprise Rebooter",
    emoji: "⚡",
    description: "You smash that 'Update Now' button like it owes you money. Unsaved work? That's a problem for Future You.",
    tagline: "Living on the edge, one forced restart at a time.",
    color: "quiz-pink",
    tip: "Pro tip: Maybe save your work first? Just a thought. A small one.",
  },
  oblivious: {
    title: "The Blissfully Unaware",
    emoji: "👻",
    description: "Updates? What updates? Your laptop has been running the same OS version since it was unboxed. You are a digital time capsule.",
    tagline: "Ignorance is bliss. Also a security risk.",
    color: "quiz-purple",
    tip: "Pro tip: Check your settings. Your laptop has 847 pending updates.",
  },
};
