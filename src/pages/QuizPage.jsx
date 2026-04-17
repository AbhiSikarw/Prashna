// src/pages/QuizPage.jsx
import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { answerQuestion, nextQuestion, finishQuiz, skipQuestion } from '../features/quiz/quizSlice';
import useTimer from '../hooks/useTimer';
import Question from '../components/Question';
import ProgressBar from '../components/ProgressBar';
import Timer from '../components/Timer';
import Button from '../components/Button';
import Loader from '../components/Loader';
import ErrorDisplay from '../components/ErrorDisplay';

const QuizPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // --- UPDATED: Get userName from the state ---
  const { questions, status, error, currentIndex, secondsRemaining, userName } = useSelector((state) => state.quiz);
  const [hasAnswered, setHasAnswered] = useState(false);

  const isActive = status === 'active';
  useTimer(isActive);

  useEffect(() => {
    // Redirect if user lands here without starting a quiz (e.g., on refresh)
    if ((status === 'idle' && questions.length === 0) || !userName) {
      navigate('/');
    }
    if (status === 'finished') {
      navigate('/results');
    }
  }, [status, questions, userName, navigate]);

  useEffect(() => {
    setHasAnswered(false);
  }, [currentIndex]);
  
  const handleAnswerSelect = (answer) => {
    setHasAnswered(true);
    dispatch(answerQuestion(answer));
  };
  
  const handleNext = () => {
    dispatch(nextQuestion());
  };

  const handleSkip = () => {
    dispatch(skipQuestion());
  };

  if (status === 'loading') return <div className="flex justify-center items-center h-screen"><Loader /></div>;
  if (status === 'error') return <div className="flex justify-center items-center h-screen"><ErrorDisplay message={error} onRetry={() => navigate('/')} /></div>;
  if (!questions || questions.length === 0 || status !== 'active') return null;

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-3xl">
        {/* --- NEW: Personalized greeting --- */}
        {userName && (
          <h2 className="text-2xl font-semibold text-center text-zinc-300 mb-4">
            Good luck, <span className="text-indigo-400">{userName}</span>!
          </h2>
        )}
        <div className="flex justify-between items-center mb-4">
          <p className="text-lg font-semibold">
            Question {currentIndex + 1} / {questions.length}
          </p>
          <Timer seconds={secondsRemaining} />
        </div>
        <ProgressBar current={currentIndex + 1} total={questions.length} />
        <Question
          question={currentQuestion}
          onAnswerSelect={handleAnswerSelect}
        />
        <div className="flex justify-between items-center mt-6">
          <Button
            onClick={handleSkip}
            disabled={hasAnswered}
            variant="secondary"
          >
            Skip
          </Button>
          <Button
            onClick={handleNext}
            disabled={!hasAnswered}
          >
            {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;