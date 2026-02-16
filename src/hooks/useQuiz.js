import { useState } from "react";
import { getQuestions } from "../api/triviaService";

export default function useQuiz() {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const startQuiz = async (amount, category, difficulty) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getQuestions(amount, category, difficulty);
      if (!data.length) throw new Error();
      setQuestions(data);
    } catch {
      setError("Could not load quiz questions");
    }
    setLoading(false);
  };

  const answer = (selected, correct) => {
    if (selected === correct) setScore((s) => s + 1);
    setIndex((i) => i + 1);
  };

  return { questions, index, score, loading, error, startQuiz, answer };
}
