import { useEffect, useState } from "react";

const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState(
    targetDate === null || targetDate === undefined
      ? 0
      : Math.max(0, targetDate - Date.now())
  );

  useEffect(() => {
    if (targetDate === null || targetDate === undefined) {
      setTimeLeft(0);
      return;
    }

    const updateCountdown = () => {
      const difference = Math.max(0, targetDate - Date.now());
      setTimeLeft(difference);

      if (difference === 0) {
        clearInterval(interval);
      }
    };

    const interval = setInterval(updateCountdown, 1000);
    updateCountdown();

    return () => clearInterval(interval);
  }, [targetDate]);

  if (targetDate === null || targetDate === undefined) {
    return <div>No expiration</div>;
  }

  const hours = Math.floor(timeLeft / 3600000);
  const minutes = Math.floor((timeLeft / 60000) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  return (
    <div>
      {String(hours).padStart(2, "0")}:
      {String(minutes).padStart(2, "0")}:
      {String(seconds).padStart(2, "0")}
    </div>
  );
};

export default Countdown;