// src/pages/HomePage.jsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
// --- UPDATED: Import the new setUserName action ---
import { fetchQuestions, setUserName } from '../features/quiz/quizSlice';
import Button from '../components/Button';

const HomePage = () => {
  // --- NEW: Local state for the name input ---
  const [name, setName] = useState('');
  const [difficulty, setDifficulty] = useState('medium');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { highScores } = useSelector((state) => state.quiz);

  const handleStart = () => {
    // Trim the name to prevent empty spaces
    if (!name.trim()) return;

    // --- UPDATED: Dispatch both actions ---
    dispatch(setUserName(name.trim()));
    dispatch(fetchQuestions({ amount: 10, difficulty }));
    navigate('/quiz');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
      <h1 className="text-5xl font-bold text-indigo-400 mb-4">Prashna?</h1>
      <p className="text-zinc-300 mb-8 max-w-md">
        Test your knowledge! Enter your name, select a difficulty, and start the quiz.
      </p>

      <div className="bg-zinc-800 p-8 rounded-lg shadow-xl w-full max-w-sm">
        {/* --- NEW: Name input field --- */}
        <div className="mb-6">
          <label htmlFor="name" className="block text-lg font-medium text-zinc-200 mb-2">
            Enter Your Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Jane Doe"
            className="w-full p-3 bg-zinc-700 text-white rounded-md border-2 border-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        
        <div className="mb-6">
          <label htmlFor="difficulty" className="block text-lg font-medium text-zinc-200 mb-2">
            Select Difficulty
          </label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full p-3 bg-zinc-700 text-white rounded-md border-2 border-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
        <Button onClick={handleStart} disabled={!name.trim()} className="w-full text-lg">
          Start Quiz
        </Button>
      </div>

      {highScores.length > 0 && (
        <div className="mt-12 w-full max-w-sm">
            <h2 className="text-2xl font-bold text-zinc-300 mb-4">High Scores</h2>
            <ul className="bg-zinc-800 p-4 rounded-lg text-left">
                {/* --- UPDATED: High score display to include the name --- */}
                {highScores.map((score, index) => (
                    <li key={index} className="flex justify-between items-center p-2 border-b border-zinc-700 last:border-b-0">
                        <div className="flex flex-col">
                          <span className="font-bold text-indigo-400">{score.name}</span>
                          <span className="text-sm text-zinc-400">{new Date(score.date).toLocaleDateString()}</span>
                        </div>
                        <span className="font-semibold text-xl">{score.score} / {score.total}</span>
                    </li>
                ))}
            </ul>
        </div>
      )}
    </div>
  );
};

export default HomePage;