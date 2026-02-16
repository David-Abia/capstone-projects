import { useEffect, useState } from "react";
import { getCategories } from "../api/triviaService";

export default function Start({ start }) {
  const [categories, setCategories] = useState([]);
  const [amount, setAmount] = useState(5);
  const [difficulty, setDifficulty] = useState("easy");
  const [category, setCategory] = useState("");

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  return (
    <div className="space-y-4 text-center">
      <h1 className="text-3xl font-bold">Quiz App</h1>

      <select onChange={(e) => setCategory(e.target.value)}>
        <option>Select Category</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <select onChange={(e) => setDifficulty(e.target.value)}>
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="border p-2"
      />

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={() => start(amount, category, difficulty)}
      >
        Start Quiz
      </button>
    </div>
  );
}
