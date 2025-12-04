import React from 'react';
import { useRouter } from 'next/router';

const ResultsPage = () => {
    const router = useRouter();
    const { wpm, accuracy, timeTaken } = router.query;

    const handleRetry = () => {
        router.push('/practice');
    };

    const handleHome = () => {
        router.push('/');
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
            <h1 className="text-4xl font-bold mb-4">Typing Test Results</h1>
            <div className="bg-white shadow-md rounded-lg p-6">
                <p className="text-xl">Words Per Minute: <span className="font-semibold">{wpm}</span></p>
                <p className="text-xl">Accuracy: <span className="font-semibold">{accuracy}%</span></p>
                <p className="text-xl">Time Taken: <span className="font-semibold">{timeTaken} seconds</span></p>
            </div>
            <div className="mt-6">
                <button onClick={handleRetry} className="bg-blue-500 text-white px-4 py-2 rounded mr-2">Retry</button>
                <button onClick={handleHome} className="bg-gray-500 text-white px-4 py-2 rounded">Home</button>
            </div>
        </div>
    );
};

export default ResultsPage;