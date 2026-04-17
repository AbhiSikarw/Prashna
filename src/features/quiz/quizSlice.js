// src/features/quiz/quizSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchQuestionsAPI } from './quizAPI';
import { shuffleArray, decodeHTMLEntities } from '../../utils/helpers';

const getHighScores = () => {
  try {
    const scoresJSON = localStorage.getItem('highScores');
    if (!scoresJSON) return [];

    const scores = JSON.parse(scoresJSON);

    if (Array.isArray(scores)) {
      // VALIDATION: Ensure each score object has the required name, score, total, and date properties.
      const validScores = scores.filter(score =>
        score &&
        typeof score.name === 'string' &&
        typeof score.score === 'number' &&
        typeof score.total === 'number' &&
        typeof score.date === 'string' &&
        !isNaN(new Date(score.date))
      );
      return validScores;
    }

    return [];
  } catch (error) {
    console.error("Could not parse high scores from localStorage. Resetting.", error);
    localStorage.removeItem('highScores');
    return [];
  }
};

const initialState = {
  questions: [],
  status: 'idle', // 'idle' | 'loading' | 'active' | 'finished' | 'error'
  error: null,
  currentIndex: 0,
  userAnswers: [],
  score: 0,
  secondsRemaining: null,
  highScores: getHighScores(),
  userName: '', // --- NEW: Add userName to the state ---
};

const QUESTION_SECONDS = 30;

export const fetchQuestions = createAsyncThunk(
  'quiz/fetchQuestions',
  async ({ amount, difficulty }, { rejectWithValue }) => {
    try {
      const data = await fetchQuestionsAPI(amount, difficulty);
      const formattedQuestions = data.map((q) => ({
        ...q,
        question: decodeHTMLEntities(q.question),
        correct_answer: decodeHTMLEntities(q.correct_answer),
        incorrect_answers: q.incorrect_answers.map(decodeHTMLEntities),
        options: shuffleArray([...q.incorrect_answers.map(decodeHTMLEntities), decodeHTMLEntities(q.correct_answer)]),
      }));
      return formattedQuestions;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    // --- NEW: Reducer to set the user's name ---
    setUserName(state, action) {
      state.userName = action.payload;
    },
    answerQuestion(state, action) {
      const currentQuestion = state.questions[state.currentIndex];
      const answer = action.payload;
      state.userAnswers.push({ question: currentQuestion.question, answer, correct_answer: currentQuestion.correct_answer, isCorrect: answer === currentQuestion.correct_answer });
      if (answer === currentQuestion.correct_answer) {
        state.score += 1;
      }
    },
    nextQuestion(state) {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        state.secondsRemaining = QUESTION_SECONDS;
      } else {
        quizSlice.caseReducers.finishQuiz(state);
      }
    },
    skipQuestion(state) {
      const currentQuestion = state.questions[state.currentIndex];
      state.userAnswers.push({ question: currentQuestion.question, answer: null, correct_answer: currentQuestion.correct_answer, isCorrect: false });
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        state.secondsRemaining = QUESTION_SECONDS;
      } else {
        quizSlice.caseReducers.finishQuiz(state);
      }
    },
    finishQuiz(state) {
        state.status = 'finished';
        // --- UPDATED: Create a new score object that includes the userName ---
        const newScore = {
          name: state.userName,
          score: state.score,
          total: state.questions.length,
          date: new Date().toISOString()
        };
        const validHighScores = getHighScores();
        const updatedHighScores = [...validHighScores, newScore]
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);
        state.highScores = updatedHighScores;
        try {
            localStorage.setItem('highScores', JSON.stringify(updatedHighScores));
        } catch (error) {
            console.error("Could not save high scores to localStorage", error);
        }
    },
    restartQuiz(state) {
      // Keep userName but reset everything else
      state.status = 'idle';
      state.questions = [];
      state.currentIndex = 0;
      state.userAnswers = [];
      state.score = 0;
      state.secondsRemaining = null;
      state.error = null;
    },
    tick(state) {
        if (state.secondsRemaining > 0) {
            state.secondsRemaining -= 1;
        } else {
            quizSlice.caseReducers.skipQuestion(state);
        }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuestions.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchQuestions.fulfilled, (state, action) => {
        state.questions = action.payload;
        state.status = 'active';
        state.secondsRemaining = QUESTION_SECONDS;
      })
      .addCase(fetchQuestions.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.payload;
      });
  },
});

// --- UPDATED: Export the new action ---
export const { setUserName, answerQuestion, nextQuestion, skipQuestion, finishQuiz, restartQuiz, tick } = quizSlice.actions;

export default quizSlice.reducer;