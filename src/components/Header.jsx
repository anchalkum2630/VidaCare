import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Header = ({ title, showBack = true, onBack }) => {
    const navigate = useNavigate();

    const handleBack = () => {
        if (onBack) {
            onBack();
        } else {
            navigate(-1);
        }
    };

    return (
        <div className="flex flex-col gap-4 mb-6">
            {showBack && (
                <button
                    onClick={handleBack}
                    className="w-10 h-10 flex items-center justify-center -ml-2 text-gray-800 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <ArrowLeft size={24} />
                </button>
            )}
            {title && (
                <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            )}
        </div>
    );
};

export default Header;
