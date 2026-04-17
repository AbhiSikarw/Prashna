import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { tick } from '../features/quiz/quizSlice';

function useTimer(isActive) {
  const dispatch = useDispatch();

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        dispatch(tick());
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, dispatch]);
}

export default useTimer;