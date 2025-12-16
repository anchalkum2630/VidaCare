import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Heart, Thermometer, Droplets, Bell, Search } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import StatsCard from '../components/StatsCard';
import DoctorCard from '../components/DoctorCard';

const Dashboard = () => {
    const navigate = useNavigate();

    const stats = [
        { icon: Activity, label: 'Heart Rate Variability', value: '98', unit: 'bmp', color: 'bg-[#2C2C2E]' },
        { icon: Heart, label: 'Average Heart Rate', value: '104', unit: 'bmp', color: 'bg-[#2C2C2E]' },
        { icon: Activity, label: 'Heart Pressure', value: '123/80', unit: '', color: 'bg-[#2C2C2E]' }, // Using Activity again as proxy
        { icon: Activity, label: 'Heart Rhythm', value: '67', unit: '/min', color: 'bg-[#2C2C2E]' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center">
            <div className="w-full max-w-md bg-[#1C1C1E] min-h-screen flex flex-col relative shadow-xl overflow-hidden pb-24 text-white">
                {/* Header */}
                <div className="p-6 pt-12 flex justify-between items-center">
                    <div className="flex gap-3 items-center">
                        <div className="w-10 h-10 rounded-full bg-orange-400 overflow-hidden">
                            <img src="https://i.pravatar.cc/150?u=user" alt="User" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400">Welcome Back</p>
                            <h2 className="text-sm font-semibold text-white">Hello Johny Jems</h2>
                        </div>
                    </div>
                    <div className="relative">
                        <Bell className="text-gray-400 hover:text-white transition-colors" size={24} />
                        <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></div>
                    </div>
                </div>

                <div className="px-6 mb-6">
                    <h1 className="text-2xl font-bold uppercase tracking-wider text-white">Heart <span className="text-[#FF7235]">Health</span></h1>
                </div>

                <div className="px-6 grid grid-cols-2 gap-4">
                    {stats.map((stat, idx) => (
                        <div key={idx} onClick={() => navigate('/diagnostics')} className="cursor-pointer">
                            <StatsCard {...stat} />
                        </div>
                    ))}
                </div>

                <div className="px-6 mt-8">
                    <h3 className="text-sm text-gray-400 mb-2">Contact to Doctor</h3>
                    <DoctorCard />
                </div>

                <BottomNav active="home" />
            </div>
        </div>
    );
};

export default Dashboard;
