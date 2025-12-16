import React from 'react';

const Input = ({ label, type = "text", placeholder, value, onChange, icon }) => {
    return (
        <div className="flex flex-col gap-2 w-full">
            {label && <label className="text-gray-600 text-sm font-medium ml-1">{label}</label>}
            <div className="relative">
                <input
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`w-full p-4 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder:text-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-base ${icon ? 'pl-12' : ''}`}
                />
                {icon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        {icon}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Input;
