export default function Result({ score, total, restart }) {
  return (
    <div className="text-center space-y-4">
      <h2 className="text-2xl font-bold">Quiz Finished 🎉</h2>
      <p className="text-xl">{score} / {total}</p>

      <button
        onClick={restart}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Play Again
      </button>
    </div>
  );
}
