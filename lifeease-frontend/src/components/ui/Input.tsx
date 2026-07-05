import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export function Input({ label, error, className = '', ...props }: InputProps) {
    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
            <input 
                className={`px-4 py-2.5 rounded-xl border bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#aa3bff]/50 focus:border-[#aa3bff] transition-colors dark:text-white ${error ? 'border-red-500' : ''} ${className}`}
                {...props} 
            />
            {error && <span className="text-xs text-red-500">{error}</span>}
        </div>
    );
}
