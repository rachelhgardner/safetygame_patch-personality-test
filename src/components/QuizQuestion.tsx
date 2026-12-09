import { motion, AnimatePresence } from "framer-motion";
import type { QuizQuestion as QuizQuestionType } from "@/data/quizData";

interface QuizQuestionProps {
  question: QuizQuestionType;
  questionIndex: number;
  totalQuestions: number;
  onAnswer: (personality: string) => void;
}

const QuizQuestion = ({ question, questionIndex, totalQuestions, onAnswer }: QuizQuestionProps) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={questionIndex}
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -80 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex flex-col items-center w-full max-w-lg px-4"
      >
        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {Array.from({ length: totalQuestions }).map((_, i) => (
            <div
              key={i}
              className={`h-2 w-12 rounded-full transition-colors duration-300 ${
                i <= questionIndex ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>

        <motion.p
          className="text-sm font-body text-muted-foreground mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Question {questionIndex + 1} of {totalQuestions}
        </motion.p>

        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground text-center leading-snug mb-2">
          {question.question}
        </h2>

        <p className="text-muted-foreground font-body mb-8">{question.subtitle}</p>

        <div className="flex flex-col gap-3 w-full">
          {question.options.map((option, i) => (
            <motion.button
              key={i}
              onClick={() => onAnswer(option.personality)}
              className="w-full text-left px-5 py-4 bg-card rounded-2xl border-2 border-border hover:border-primary font-body text-card-foreground transition-colors group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-2xl mr-3 group-hover:scale-110 inline-block transition-transform">
                {option.emoji}
              </span>
              <span className="text-base md:text-lg">{option.text}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuizQuestion;
