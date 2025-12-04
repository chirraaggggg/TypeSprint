import React from 'react';

interface WPMCounterProps {
  wpm: number;
}

const WPMCounter: React.FC<WPMCounterProps> = ({ wpm }) => {
  return (
    <div className="wpm-counter">
      <h2 className="text-2xl font-bold">Words Per Minute</h2>
      <p className="text-4xl">{wpm}</p>
    </div>
  );
};

export default WPMCounter;