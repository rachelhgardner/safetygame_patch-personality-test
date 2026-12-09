import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import QuizStart from "@/components/QuizStart";
import QuizQuestion from "@/components/QuizQuestion";
import QuizResult from "@/components/QuizResult";
import { questions, personalities } from "@/data/quizData";

type Stage = "start" | "quiz" | "result";

const Index = () => {
  const [stage, setStage] = useState<Stage>("start");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const handleStart = useCallback(() => {
    setStage("quiz");
    setQuestionIndex(0);
    setAnswers([]);
  }, []);

  const handleAnswer = useCallback((personality: string) => {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (newAnswers.length >= questions.length) {
      setStage("result");
    } else {
      setQuestionIndex((prev) => prev + 1);
    }
  }, [answers]);

  const getResult = () => {
    const counts: Record<string, number> = {};
    answers.forEach((a) => {
      counts[a] = (counts[a] || 0) + 1;
    });
    const winner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "procrastinator";
    return personalities[winner];
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center py-12 relative overflow-hidden">
      {/* Decorative bg blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 rounded-full bg-quiz-purple/10 blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 rounded-full bg-quiz-pink/10 blur-3xl" />
      <div className="absolute top-[40%] right-[10%] w-48 h-48 rounded-full bg-quiz-yellow/10 blur-3xl" />

      <AnimatePresence mode="wait">
        {stage === "start" && <QuizStart key="start" onStart={handleStart} />}
        {stage === "quiz" && (
          <QuizQuestion
            key={`q-${questionIndex}`}
            question={questions[questionIndex]}
            questionIndex={questionIndex}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
          />
        )}
        {stage === "result" && (
          <QuizResult key="result" personality={getResult()} onRestart={handleStart} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
