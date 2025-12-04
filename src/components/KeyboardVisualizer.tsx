import React from 'react';

const KeyboardVisualizer: React.FC<{ keysPressed: string[] }> = ({ keysPressed }) => {
    return (
        <div className="keyboard-visualizer">
            <div className="keys">
                {keysPressed.map((key, index) => (
                    <div key={index} className="key">
                        {key}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default KeyboardVisualizer;