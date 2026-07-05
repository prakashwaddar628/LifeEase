import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'danger';
    fullWidth?: boolean;
}

export function Button({ children, variant = 'primary', fullWidth, className = '', ...props }: ButtonProps) {
    const baseStyle = "px-4 py-2 rounded-xl font-medium transition-all duration-200 active:scale-95";
    const variants = {
        primary: "bg-[#aa3bff] hover:bg-[#9b2cee] text-white shadow-md shadow-[#aa3bff]/20",
        secondary: "bg-gray-100 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-100",
        outline: "border-2 border-gray-200 hover:border-[#aa3bff] text-gray-700 dark:text-gray-300 dark:border-gray-600",
        danger: "bg-red-500 hover:bg-red-600 text-white"
    };

    const widthStyle = fullWidth ? "w-full" : "";

    return (
        <button className={`${baseStyle} ${variants[variant]} ${widthStyle} ${className}`} {...props}>
            {children}
        </button>
    );
}
