
import { useState, useEffect } from "react";

function useDebounce(value, delay) {
  const [DebounceState, setDebounceState] = useState(value)


  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceState(value)
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);


  return DebounceState;
}

export default useDebounce;

