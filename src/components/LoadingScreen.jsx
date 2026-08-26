import { useEffect, useState } from 'react';

export const LoadingScreen = ({ onComplete }) => {
  const [text, setText] = useState('');
  const fullText = '<Armando Vinicius />';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;

      if (index > fullText.length) {
        clearInterval(interval);

        setTimeout(() => {
          onComplete();
        }, 1000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-gruvbox-nav text-gruvbox-fg flex flex-col items-center justify-center">
      <div className="mb-4 text-4xl font-mono font-bold">
        {text}
        <span className="animate-blink ml-1 text-gruvbox-orange">|</span>
      </div>
      <div className="w-[200px] h-[2px] bg-gruvbox-card rounded relative overflow-hidden">
        <div className="w-[40%] h-full bg-gruvbox-yellow shadow-[0_0_15px_#D79921] animate-loading-bar"></div>
      </div>
    </div>
  );
};
