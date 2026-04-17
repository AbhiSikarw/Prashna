// src/pages/ResultsPage.jsx
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { restartQuiz } from '../features/quiz/quizSlice';
import Button from '../components/Button';
import ResultsSummary from '../components/ResultsSummary';
import { motion } from 'framer-motion';

const ResultsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { score, questions, userAnswers, status } = useSelector((state) => state.quiz);

  useEffect(() => {
    if (status !== 'finished') {
      navigate('/');
    }
  }, [status, navigate]);

  const handleRestart = () => {
    dispatch(restartQuiz());
    navigate('/');
  };

  if (!questions || questions.length === 0) return null; // Guard against refresh
  
  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-3xl bg-zinc-800 p-8 rounded-lg shadow-xl"
      >
        <h1 className="text-4xl font-bold text-center text-indigo-400 mb-4">Quiz Complete!</h1>
        <p className="text-2xl text-center text-zinc-200 mb-8">
          You scored <span className="font-bold text-green-400">{score}</span> out of {questions.length} ({percentage}%)
        </p>
        
        <h2 className="text-2xl font-semibold mb-4 border-b border-zinc-600 pb-2">Answer Summary</h2>
        <ResultsSummary userAnswers={userAnswers} />
        
        <div className="mt-8 text-center">
          <Button onClick={handleRestart}>
            Restart Quiz
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default ResultsPage;