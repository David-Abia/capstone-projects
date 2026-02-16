import { shuffle } from "../utils/shuffle";
import { decode } from "../utils/decode";

export default function Question({ q, answer }) {
  const options = shuffle([
    ...q.incorrect_answers,
    q.correct_answer,
  ]);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">{decode(q.question)}</h2>

      {options.map((opt, i) => (
        <button
          key={i}
          onClick={() => answer(opt, q.correct_answer)}
          className="block w-full border p-2 rounded hover:bg-gray-100"
        >
          {decode(opt)}
        </button>
      ))}
    </div>
  );
}
