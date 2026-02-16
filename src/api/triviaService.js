import axios from "axios";

const BASE = "https://opentdb.com";

export const getCategories = async () => {
  const res = await axios.get(`${BASE}/api_category.php`);
  return res.data.trivia_categories;
};

export const getQuestions = async (amount, category, difficulty) => {
  const res = await axios.get(
    `${BASE}/api.php?amount=${amount}&category=${category}&difficulty=${difficulty}&type=multiple`
  );
  return res.data.results;
};
