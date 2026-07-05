import React from 'react';
import { Card } from '../components/ui/Card';
import { Construction, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ComingSoon() {
    return (
        <div className="max-w-2xl mx-auto text-center py-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="flex flex-col items-center justify-center p-12 bg-gray-50 dark:bg-gray-800/50 border-dashed border-2 border-gray-200 dark:border-gray-700">
                <div className="p-4 rounded-full bg-[#aa3bff]/10 text-[#aa3bff] mb-6 animate-pulse">
                    <Construction size={48} />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Coming Soon!
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md">
                    We are working hard to build this feature. This tool will be available in the next major update. Stay tuned!
                </p>
                <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white font-semibold hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors shadow-sm">
                    <ArrowLeft size={18} />
                    Back to Home
                </Link>
            </Card>
        </div>
    );
}
