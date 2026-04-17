

const Timer = ({ seconds }) => (
    <div className={`text-4xl font-bold ${seconds <= 5 ? 'text-red-500 animate-pulse' : 'text-zinc-300'}`}>
        {seconds}
    </div>
);

export default Timer;