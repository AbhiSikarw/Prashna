
import { useState, useEffect } from 'react'; 
import { motion } from 'framer-motion';

const Question = ({ question, onAnswerSelect }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const hasAnswered = selectedOption !== null;



  useEffect(() => {
    setSelectedOption(null);
  }, [question]);

  const handleSelect = (option) => {
    if (hasAnswered) return;
    setSelectedOption(option);
    onAnswerSelect(option);
  };

  const getOptionClass = (option) => {
    if (!hasAnswered) {
      return 'bg-zinc-700 hover:bg-zinc-600';
    }
    if (option === question.correct_answer) {
      return 'bg-green-700'; 
    }
    if (option === selectedOption) {
      return 'bg-red-700'; 
    }
    return 'bg-zinc-700 opacity-50'; 
  };
  
  return (
    <motion.div

      key={question.question}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
      className="bg-zinc-800 p-8 rounded-lg shadow-lg w-full"
    >
      <h2 className="text-2xl font-bold mb-6 text-zinc-100">{question.question}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => handleSelect(option)}
            disabled={hasAnswered}
            className={`w-full p-4 text-left rounded-lg transition-all duration-200 text-white font-medium ${getOptionClass(option)} ${hasAnswered ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            aria-label={`Select answer: ${option}`}
          >
            {option}
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default Question;