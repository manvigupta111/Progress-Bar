import { useState, useEffect } from "react";
import "./ProgressBar.css";
export default function ProgressBar() {
  const [bar, setBar] = useState(0);
  useEffect(() => {
    const intervalId = setInterval(() => {
      setBar((prevBarValue) => {
        if (prevBarValue >= 100) {
          clearInterval(intervalId);
          return prevBarValue;
        } else {
          return prevBarValue + 5;
        }
      });
    }, 150);
  }, []);
  return (
    <div className="container">
      <div
        className="progress"
        style={{ transform: `translateX(${bar - 100}%)` }}
      ></div>
    </div>
  );
}
