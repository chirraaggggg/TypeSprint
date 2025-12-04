import React, { useEffect, useState } from 'react';
import { useTypingEngine } from '../hooks/useTypingEngine';
import { useTimer } from '../hooks/useTimer';

const TypingArea: React.FC = () => {
    const { textToType, userInput, handleInputChange, resetTyping } = useTypingEngine();
    const { timeRemaining, startTimer, resetTimer } = useTimer();

    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        if (isTyping) {
            startTimer();
        }
    }, [isTyping, startTimer]);

    const handleFocus = () => {
        setIsTyping(true);
    };

    const handleReset = () => {
        resetTyping();
        resetTimer();
        setIsTyping(false);
    };

    return (
        <div className="flex flex-col items-center">
            <div className="text-lg mb-4">
                Time Remaining: {timeRemaining} seconds
            </div>
            <div className="border p-4 rounded-lg w-full max-w-md">
                <p className="text-gray-700">{textToType}</p>
                <input
                    type="text"
                    value={userInput}
                    onChange={handleInputChange}
                    onFocus={handleFocus}
                    className="mt-2 p-2 border rounded w-full"
                    placeholder="Start typing..."
                />
            </div>
            <button
                onClick={handleReset}
                className="mt-4 bg-blue-500 text-white py-2 px-4 rounded"
            >
                Reset
            </button>
        </div>
    );
};

export default TypingArea;