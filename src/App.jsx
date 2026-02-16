import useQuiz from "./hooks/useQuiz";
import Start from "./components/Start";
import Question from "./components/Question";
import Result from "./components/Result";
import Loader from "./components/Loader";
import Error from "./components/Error";

export default function App() {
  const quiz = useQuiz();

  if (quiz.loading) return <Loader />;
  if (quiz.error) return <Error msg={quiz.error} />;

  if (!quiz.questions.length)
    return <Start start={quiz.startQuiz} />;

  if (quiz.index >= quiz.questions.length)
    return (
      <Result
        score={quiz.score}
        total={quiz.questions.length}
        restart={() => location.reload()}
      />
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Question
        q={quiz.questions[quiz.index]}
        answer={quiz.answer}
      />
    </div>
  );
}
