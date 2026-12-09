import { motion } from "framer-motion";

interface QuizStartProps {
  onStart: () => void;
}

const FloatingEmoji = ({ emoji, delay, x, y }: { emoji: string; delay: number; x: string; y: string }) => (
  <motion.span
    className="absolute text-3xl md:text-4xl select-none"
    style={{ left: x, top: y }}
    animate={{ y: [0, -12, 0], rotate: [0, 10, -10, 0] }}
    transition={{ duration: 3, repeat: Infinity, delay, ease: "easeInOut" }}
  >
    {emoji}
  </motion.span>
);

const QuizStart = ({ onStart }: QuizStartProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center text-center px-6 relative"
    >
      <div className="relative w-full max-w-md h-32 mb-4">
        <FloatingEmoji emoji="💻" delay={0} x="10%" y="20%" />
        <FloatingEmoji emoji="🔄" delay={0.5} x="80%" y="10%" />
        <FloatingEmoji emoji="😱" delay={1} x="50%" y="0%" />
        <FloatingEmoji emoji="🔧" delay={1.5} x="25%" y="60%" />
        <FloatingEmoji emoji="✨" delay={0.8} x="70%" y="55%" />
      </div>

      <motion.h1
        className="text-4xl md:text-5xl font-bold font-display text-foreground leading-tight"
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Patch Day
        <br />
        <span className="text-primary">Personality Test</span>
      </motion.h1>

      <motion.p
        className="text-lg md:text-xl text-muted-foreground font-body mt-4 max-w-sm"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Answer 3 silly questions. Discover your update personality. Question everything.
      </motion.p>

      <motion.button
        onClick={onStart}
        className="mt-8 px-10 py-4 bg-primary text-primary-foreground font-display font-bold text-xl rounded-full shadow-lg hover:shadow-xl transition-shadow"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Let's Go! 🚀
      </motion.button>
    </motion.div>
  );
};

export default QuizStart;
