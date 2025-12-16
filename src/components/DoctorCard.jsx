import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';

const DoctorCard = () => {
    return (
        <div className="bg-[#2C2C2E] p-4 rounded-2xl flex items-center gap-4 mt-6">
            <div className="w-12 h-12 rounded-full bg-orange-200 overflow-hidden">
                <img src="https://i.pravatar.cc/150?u=doctor" alt="Doctor" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
                <h4 className="text-white font-semibold">Robert Fox</h4>
                <p className="text-xs text-gray-400">Cardiologist</p>
            </div>
            <div className="flex gap-2">
                <button className="p-2 bg-[#3A3A3C] rounded-full text-gray-300 hover:bg-[#FF7235] hover:text-white transition-colors">
                    <MessageSquare size={18} />
                </button>
                <button className="p-2 bg-[#3A3A3C] rounded-full text-gray-300 hover:bg-[#FF7235] hover:text-white transition-colors">
                    <Phone size={18} />
                </button>
            </div>
        </div>
    );
};

export default DoctorCard;
