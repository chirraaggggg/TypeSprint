import React, { useState, useEffect } from 'react';
import TypingArea from '../../components/TypingArea';
import WPMCounter from '../../components/WPMCounter';
import AccuracyGraph from '../../components/AccuracyGraph';
import SessionControls from '../../components/SessionControls';
import { useTypingEngine } from '../../hooks/useTypingEngine';
import { useTimer } from '../../hooks/useTimer';

const PracticePage = () => {
    const { text, handleInput, resetTyping } = useTypingEngine();
    const { time, startTimer, stopTimer } = useTimer();
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        if (isTyping) {
            startTimer();
        } else {
            stopTimer();
        }
    }, [isTyping, startTimer, stopTimer]);

    const handleStart = () => {
        resetTyping();
        setIsTyping(true);
    };

    const handleStop = () => {
        setIsTyping(false);
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen p-4">
            <h1 className="text-2xl font-bold mb-4">Typing Practice</h1>
            <WPMCounter time={time} />
            <TypingArea text={text} onInput={handleInput} />
            <AccuracyGraph />
            <SessionControls onStart={handleStart} onStop={handleStop} />
        </div>
    );
};

export default PracticePage;