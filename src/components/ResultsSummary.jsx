

const ResultsSummary = ({ userAnswers }) => (
  <div className="space-y-4">
    {userAnswers.map((answer, index) => (
      <div key={index} className={`p-4 rounded-lg ${answer.isCorrect ? 'bg-green-900/50 border-green-700' : 'bg-red-900/50 border-red-700'} border`}>
        <p className="font-semibold text-zinc-200">{index + 1}. {answer.question}</p>
        <p className={`mt-2 ${answer.isCorrect ? 'text-green-300' : 'text-red-300'}`}>

          Your answer: {answer.answer ?? <span className="text-yellow-400">Skipped / No Answer</span>}
          {!answer.isCorrect && (
            <span className="block text-green-300 mt-1">
              Correct answer: {answer.correct_answer}
            </span>
          )}
        </p>
      </div>
    ))}
  </div>
);

export default ResultsSummary;