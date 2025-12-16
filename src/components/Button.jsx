import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, onClick, className, type = 'button', variant = 'primary' }) => {
    const baseStyles = "w-full py-4 rounded-xl font-semibold text-lg transition-colors duration-200 outline-none focus:ring-2 focus:ring-offset-1";

    const variants = {
        primary: "bg-primary text-white hover:bg-opacity-90 active:scale-[0.99]",
        outline: "bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-50",
        ghost: "text-primary hover:bg-gray-50",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={twMerge(baseStyles, variants[variant], className)}
        >
            {children}
        </button>
    );
};

export default Button;
