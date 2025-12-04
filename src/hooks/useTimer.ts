import { useEffect, useRef, useState } from 'react';

const useTimer = (initialTime: number) => {
    const [time, setTime] = useState(initialTime);
    const [isActive, setIsActive] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const startTimer = () => {
        if (!isActive) {
            setIsActive(true);
            intervalRef.current = setInterval(() => {
                setTime((prevTime) => {
                    if (prevTime <= 0) {
                        clearInterval(intervalRef.current!);
                        setIsActive(false);
                        return 0;
                    }
                    return prevTime - 1;
                });
            }, 1000);
        }
    };

    const stopTimer = () => {
        clearInterval(intervalRef.current!);
        setIsActive(false);
    };

    const resetTimer = () => {
        clearInterval(intervalRef.current!);
        setTime(initialTime);
        setIsActive(false);
    };

    useEffect(() => {
        return () => {
            clearInterval(intervalRef.current!);
        };
    }, []);

    return { time, isActive, startTimer, stopTimer, resetTimer };
};

export default useTimer;