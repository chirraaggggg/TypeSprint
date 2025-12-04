import React from 'react';

const SessionControls: React.FC<{ onStart: () => void; onStop: () => void; onRetry: () => void; }> = ({ onStart, onStop, onRetry }) => {
    return (
        <div className="flex justify-center space-x-4 mt-4">
            <button 
                onClick={onStart} 
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
                Start
            </button>
            <button 
                onClick={onStop} 
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
            >
                Stop
            </button>
            <button 
                onClick={onRetry} 
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
            >
                Retry
            </button>
        </div>
    );
};

export default SessionControls;