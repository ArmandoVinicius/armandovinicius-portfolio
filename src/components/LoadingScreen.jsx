import { useEffect, useState } from 'react';

const FULL_TEXT = '<Armando Vinicius />';

export const LoadingScreen = ({ onComplete }) => {
  const [text, setText] = useState('');

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onComplete();
      return undefined;
    }

    let index = 0;
    let completionTimeoutId = null;

    const intervalId = setInterval(() => {
      setText(FULL_TEXT.substring(0, index));
      index++;

      if (index > FULL_TEXT.length) {
        clearInterval(intervalId);
        completionTimeoutId = setTimeout(() => {
          onComplete();
        }, 350);
      }
    }, 55);

    return () => {
      clearInterval(intervalId);
      if (completionTimeoutId !== null) {
        clearTimeout(completionTimeoutId);
      }
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 bg-gruvbox-nav text-gruvbox-fg flex flex-col items-center justify-center px-4"
    >
      <div className="mb-4 text-2xl sm:text-4xl font-mono font-bold text-center">
        {text}
        <span className="animate-blink ml-1 text-gruvbox-orange" aria-hidden="true">
          |
        </span>
      </div>
      <div className="w-[200px] h-[2px] bg-gruvbox-card rounded relative overflow-hidden">
        <div className="w-[40%] h-full bg-gruvbox-yellow shadow-[0_0_15px_#D79921] animate-loading-bar" />
      </div>
    </div>
  );
};
