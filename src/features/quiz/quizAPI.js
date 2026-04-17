const API_URL = 'https://opentdb.com/api.php';

export const fetchQuestionsAPI = async (amount = 10, difficulty = 'medium') => {
  try {
    const response = await fetch(`${API_URL}?amount=${amount}&difficulty=${difficulty}&type=multiple`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    if (data.response_code !== 0) {
        throw new Error('Failed to fetch questions. Please try different settings.');
    }
    return data.results;
  } catch (error) {
    console.error("API Fetch Error:", error);
    throw error;
  }
};