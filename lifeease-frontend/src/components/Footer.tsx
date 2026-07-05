import React from 'react';
import { Heart } from 'lucide-react';

export function Footer() {
    return (
        <footer className="w-full py-8 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transition-colors mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-gray-500 dark:text-gray-400 font-medium">
                    © {new Date().getFullYear()} LifeEase. All rights reserved.
                </div>
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 font-medium">
                    Built with <Heart size={16} className="text-red-500 fill-current" /> for everyday life
                </div>
            </div>
        </footer>
    );
}
