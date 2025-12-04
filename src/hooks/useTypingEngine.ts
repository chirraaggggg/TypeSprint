import { useState, useEffect, useCallback } from 'react';

const useTypingEngine = (text: string) => {
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [errors, setErrors] = useState(0);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [wpm, setWpm] = useState(0);
    const [startTime, setStartTime] = useState<number | null>(null);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setInput(value);

        if (!isTyping) {
            setIsTyping(true);
            setStartTime(Date.now());
        }

        if (value[currentIndex] !== text[currentIndex]) {
            setErrors((prev) => prev + 1);
        }

        if (value.length > text.length) {
            setInput(value.slice(0, text.length));
            return;
        }

        setCurrentIndex(value.length);
    };

    const calculateWPM = useCallback(() => {
        if (startTime) {
            const elapsedTime = (Date.now() - startTime) / 60000; // Convert to minutes
            const wordsTyped = input.trim().split(' ').length;
            setWpm(Math.round(wordsTyped / elapsedTime));
        }
    }, [input, startTime]);

    useEffect(() => {
        if (isTyping) {
            calculateWPM();
        }
    }, [input, isTyping, calculateWPM]);

    const resetTyping = () => {
        setInput('');
        setIsTyping(false);
        setErrors(0);
        setCurrentIndex(0);
        setWpm(0);
        setStartTime(null);
    };

    return {
        input,
        handleInputChange,
        isTyping,
        errors,
        currentIndex,
        wpm,
        resetTyping,
    };
};

export default useTypingEngine;