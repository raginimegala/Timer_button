import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const handleStart = () => {
    if (isRunning) return;
    setIsRunning(true);
    setTime(0);

    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  const handleStop = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  const handleResume = () => {

    if(isRunning) return;
    setIsRunning(true)

    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setTime(0);
    setIsRunning(false);
  };

  const minute = Math.floor(time / 60);
  const seconds = time % 60;
  const formattedTime = `${minute.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

return (
  <>
    <h1>{formattedTime}</h1>
    <button onClick={handleStart}>start</button>
    <button onClick={handleResume}>resume</button>
    <button onClick={handleStop}>stop</button>
    <button onClick={handleReset}>Reset</button>
  </>
);
}
export default App;
