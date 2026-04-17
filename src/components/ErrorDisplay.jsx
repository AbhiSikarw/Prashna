

const ErrorDisplay = ({ message, onRetry }) => (
  <div className="text-center p-8 bg-red-900/50 border border-red-700 rounded-lg">
    <h3 className="text-xl font-bold text-red-400 mb-2">An Error Occurred</h3>
    <p className="text-red-300 mb-4">{message || "Something went wrong."}</p>
    {onRetry && (
      <button onClick={onRetry} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
        Try Again
      </button>
    )}
  </div>
);

export default ErrorDisplay;