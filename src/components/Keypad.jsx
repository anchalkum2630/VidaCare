import React from 'react';
import { Delete } from 'lucide-react';

const Keypad = ({ onKeyPress, onDelete, className }) => {
    const keys = [
        { label: '1', sub: '' }, { label: '2', sub: 'ABC' }, { label: '3', sub: 'DEF' },
        { label: '4', sub: 'GHI' }, { label: '5', sub: 'JKL' }, { label: '6', sub: 'MNO' },
        { label: '7', sub: 'PQRS' }, { label: '8', sub: 'TUV' }, { label: '9', sub: 'WXYZ' },
        { label: '', sub: '' }, { label: '0', sub: '' }, { label: 'del', sub: '' },
    ];

    return (
        <div className={`grid grid-cols-3 gap-2 p-4 bg-gray-200 mt-auto ${className}`}>
            {keys.map((key, index) => {
                if (key.label === 'del') {
                    return (
                        <button
                            key={index}
                            onClick={onDelete}
                            className="flex items-center justify-center p-4 rounded-lg active:bg-gray-300 transition-colors"
                        >
                            <div className="w-full h-full flex items-center justify-center">
                                <Delete className="w-6 h-6 text-gray-700" />
                            </div>
                        </button>
                    );
                }

                if (key.label === '') {
                    return <div key={index}></div>;
                }

                return (
                    <button
                        key={index}
                        onClick={() => onKeyPress(key.label)}
                        className="flex flex-col items-center justify-center p-3 sm:py-4 bg-white rounded-lg shadow-sm active:bg-gray-50 transition-colors"
                    >
                        <span className="text-xl sm:text-2xl font-medium text-gray-900">{key.label}</span>
                        {key.sub && <span className="text-[10px] text-gray-500 font-medium tracking-wider">{key.sub}</span>}
                    </button>
                );
            })}
        </div>
    );
};

export default Keypad;
