import React from 'react';

const StatsCard = ({ icon: Icon, label, value, unit, colorClass = "bg-[#2C2C2E]" }) => {
    return (
        <div className={`${colorClass} p-4 rounded-2xl flex flex-col items-start gap-3 h-32 justify-between`}>
            <div className="p-2 bg-white/5 rounded-full text-gray-300">
                <Icon size={20} />
            </div>
            <div>
                <p className="text-xs text-gray-400 mb-1">{label}</p>
                <p className="text-xl font-bold text-white">
                    {value} <span className="text-xs font-normal text-gray-400">{unit}</span>
                </p>
            </div>
        </div>
    );
};

export default StatsCard;
