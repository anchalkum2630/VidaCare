import React from 'react';
import { Home, Heart, Activity, User, Settings } from 'lucide-react';

const BottomNav = ({ active = 'home' }) => {
    const navItems = [
        { id: 'home', icon: Home, label: '' },
        { id: 'heart', icon: Heart, label: '' }, // Using Heart as proxy for the second icon
        { id: 'profile', icon: User, label: '' },
        { id: 'settings', icon: Settings, label: '' },
    ];

    return (
        <div className="bg-[#1C1C1E] p-4 flex justify-around items-center rounded-t-3xl absolute bottom-0 w-full max-w-md border-t border-gray-800">
            {navItems.map((item) => (
                <button key={item.id} className={`p-3 rounded-full ${active === item.id ? 'bg-[#FF7235] text-white' : 'text-gray-500 hover:text-gray-300'}`}>
                    <item.icon size={24} />
                </button>
            ))}
        </div>
    );
};

export default BottomNav;
