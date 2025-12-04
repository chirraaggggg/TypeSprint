import React from 'react';
import Link from 'next/link';

const Header: React.FC = () => {
    return (
        <header className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-2xl font-bold">Typing Practice App</h1>
                <nav>
                    <ul className="flex space-x-4">
                        <li>
                            <Link href="/" className="hover:underline">Home</Link>
                        </li>
                        <li>
                            <Link href="/practice" className="hover:underline">Practice</Link>
                        </li>
                        <li>
                            <Link href="/results" className="hover:underline">Results</Link>
                        </li>
                        <li>
                            <Link href="/settings" className="hover:underline">Settings</Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;