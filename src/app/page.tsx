import React from 'react';
import TypingArea from '../components/TypingArea';
import WPMCounter from '../components/WPMCounter';
import AccuracyGraph from '../components/AccuracyGraph';
import SessionControls from '../components/SessionControls';

const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">Typing Practice App</h1>
      <TypingArea />
      <WPMCounter />
      <AccuracyGraph />
      <SessionControls />
    </div>
  );
};

export default HomePage;