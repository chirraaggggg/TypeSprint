import React from 'react';

const SettingsPage: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
            <h1 className="text-3xl font-bold mb-4">Settings</h1>
            <div className="bg-white shadow-md rounded-lg p-6 w-80">
                <h2 className="text-xl font-semibold mb-2">Customize Your Experience</h2>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">Typing Mode</label>
                    <select className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-500">
                        <option value="standard">Standard</option>
                        <option value="code">Code</option>
                        <option value="quotes">Quotes</option>
                    </select>
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">Theme</label>
                    <select className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-500">
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                    </select>
                </div>
                <button className="w-full bg-blue-500 text-white font-semibold py-2 rounded-md hover:bg-blue-600">
                    Save Settings
                </button>
            </div>
        </div>
    );
};

export default SettingsPage;