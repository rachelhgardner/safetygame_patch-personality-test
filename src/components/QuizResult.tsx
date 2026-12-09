import { motion } from "framer-motion";
import type { Personality } from "@/data/quizData";

interface QuizResultProps {
  personality: Personality;
  onRestart: () => void;
}

const Confetti = () => {
  const pieces = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.5,
    color: ["bg-quiz-orange", "bg-quiz-teal", "bg-quiz-pink", "bg-quiz-purple", "bg-quiz-yellow"][i % 5],
    size: 6 + Math.random() * 8,
    rotation: Math.random() * 360,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-sm ${p.color}`}
          style={{ left: `${p.x}%`, width: p.size, height: p.size, rotate: p.rotation }}
          initial={{ top: "-5%", opacity: 1 }}
          animate={{ top: "105%", opacity: 0, rotate: p.rotation + 360 }}
          transition={{ duration: 2 + Math.random(), delay: p.delay, ease: "easeIn" }}
        />
      ))}
    </div>
  );
};

const QuizResult = ({ personality, onRestart }: QuizResultProps) => {
  return (
    <div className="relative flex flex-col items-center w-full max-w-md px-4">
      <Confetti />

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
        className="text-7xl md:text-8xl mb-4"
      >
        {personality.emoji}
      </motion.div>

      <motion.p
        className="text-sm font-body text-muted-foreground uppercase tracking-widest mb-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        You are...
      </motion.p>

      <motion.h2
        className="text-3xl md:text-4xl font-display font-bold text-foreground text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        {personality.title}
      </motion.h2>

      <motion.p
        className="text-lg text-muted-foreground font-body italic mt-2 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        {personality.tagline}
      </motion.p>

      <motion.div
        className="mt-6 p-6 bg-card rounded-2xl border-2 border-border text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <p className="text-base font-body text-card-foreground leading-relaxed">
          {personality.description}
        </p>
        <p className="text-sm text-muted-foreground mt-4 font-body">
          💡 {personality.tip}
        </p>
      </motion.div>

      <motion.div
        className="flex gap-3 mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        <motion.button
          onClick={onRestart}
          className="px-8 py-3 bg-primary text-primary-foreground font-display font-bold text-lg rounded-full shadow-md"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Try Again 🔄
        </motion.button>
      </motion.div>
    </div>
  );
};

export default QuizResult;
