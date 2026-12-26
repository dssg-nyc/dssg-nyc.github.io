import { useEffect, useState } from 'react';

const WORDS = ['data', 'AI'];

function RotatingWord() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % WORDS.length), 3000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="grant-swap" aria-hidden="true">
      <span key={index} className="grant-swap-word">{WORDS[index]}</span>
    </span>
  );
}

export default RotatingWord;
