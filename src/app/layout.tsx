import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ThemeProvider } from '../hooks/useTheme';
import '../styles/globals.css';
import '../styles/tailwind.css';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <ThemeProvider>
            <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-grow">{children}</main>
                <Footer />
            </div>
        </ThemeProvider>
    );
};

export default Layout;