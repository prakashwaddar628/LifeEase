import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutGrid, Moon, Sun } from 'lucide-react';

export function Navbar() {
    const [darkMode, setDarkMode] = React.useState(false);

    const toggleDark = () => {
        setDarkMode(!darkMode);
        document.documentElement.classList.toggle('dark');
    };

    return (
        <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-gradient-to-tr from-[#aa3bff] to-[#c974ff] text-white p-2 rounded-xl group-hover:scale-105 transition-transform shadow-lg shadow-[#aa3bff]/30">
                            <LayoutGrid size={24} />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">LifeEase</span>
                    </Link>
                    
                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex gap-6 font-medium text-gray-600 dark:text-gray-300">
                            <Link to="/" className="hover:text-[#aa3bff] transition-colors">Home</Link>
                            <Link to="/categories" className="hover:text-[#aa3bff] transition-colors">Categories</Link>
                        </div>
                        <button 
                            onClick={toggleDark}
                            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
                        >
                            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
