import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, FileText, Activity } from 'lucide-react';
import BottomNav from '../components/BottomNav';

const Diagnostics = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center">
            <div className="w-full max-w-md bg-[#1C1C1E] min-h-screen flex flex-col relative shadow-xl overflow-hidden pb-24 text-white">
                <div className="p-6 pt-12 flex justify-between items-center text-xs text-gray-400 mb-2">
                    <span>9:41</span>
                    <span>Signal/Wifi/Bat</span>
                </div>

                {/* Header */}
                <div className="px-6 flex justify-between items-center mb-8">
                    <button onClick={() => navigate(-1)} className="text-gray-300 hover:text-white">
                        <ArrowLeft size={24} />
                    </button>
                    <div className="flex gap-4">
                        <button className="text-gray-300 hover:text-white"><FileText size={24} /></button>
                        <button className="text-gray-300 hover:text-white"><Share2 size={24} /></button>
                    </div>
                </div>

                <div className="px-6 mb-6">
                    <h1 className="text-2xl font-semibold uppercase tracking-wider text-white">Diagonstics</h1>
                </div>

                <div className="px-6 flex flex-col gap-6">

                    {/* Heartbeat Chart Card */}
                    <div className="bg-[#2C2C2E] rounded-3xl p-6 relative overflow-hidden">
                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/5 rounded-full text-gray-400">
                                    <Activity size={20} />
                                </div>
                                <span className="font-medium">Heartbeat</span>
                            </div>
                            <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-bold">67</span>
                                <span className="text-xs text-gray-400">bpm</span>
                            </div>
                        </div>

                        {/* Mock Bar Chart */}
                        <div className="h-24 flex items-end justify-between gap-2 px-2 opacity-50 relative z-10">
                            {[40, 60, 45, 70, 50, 80, 60, 90, 70, 50, 60, 40].map((h, i) => (
                                <div key={i} className="w-full bg-[#5E5CE6]" style={{ height: `${h}%`, borderRadius: '4px' }}></div>
                            ))}
                        </div>
                    </div>

                    {/* R-R Interval Card */}
                    <div className="bg-[#2C2C2E] rounded-3xl p-6">
                        <div className="flex justify-between items-start mb-8">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/5 rounded-full text-gray-400">
                                    <Activity size={20} />
                                </div>
                                <div>
                                    <span className="font-medium block">675 <span className="text-xs font-normal text-gray-400">ms</span></span>
                                    <span className="text-xs text-gray-400">R-R Interval</span>
                                </div>
                            </div>
                        </div>

                        {/* Mock Line Chart */}
                        <div className="h-24 relative flex items-center">
                            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                                <path d="M0,50 L20,50 L30,20 L40,80 L50,50 L80,50 L90,20 L100,80 L110,50 L140,50 L150,20 L160,80 L170,50 L200,50"
                                    fill="none" stroke="gray" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                                <path d="M0,50 L20,50 L30,20 L40,80 L50,50 L80,50 L90,20 L100,80 L110,50 L140,50"
                                    fill="none" stroke="#FF7235" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                            </svg>
                            <div className="absolute w-full flex justify-between text-[10px] text-gray-500 top-full mt-2">
                                <span>677 ms</span>
                                <span>687 ms</span>
                            </div>
                        </div>
                    </div>

                    {/* Results Card */}
                    <div onClick={() => navigate('/results')} className="bg-[#2C2C2E] rounded-3xl p-6 cursor-pointer hover:bg-[#3A3A3C] transition-colors">
                        <h3 className="text-gray-400 font-medium mb-1">Results</h3>
                        <p className="text-sm text-gray-500 mb-4">You are claim and ready!</p>

                        <div className="bg-[#3A3A3C] rounded-full h-2 w-full mb-3 overflow-hidden">
                            <div className="bg-[#FFD60A] w-[20%] h-full rounded-full"></div>
                        </div>
                        <div className="bg-[#3A3A3C] rounded-full h-2 w-full overflow-hidden">
                            <div className="bg-[#FF7235] w-[40%] h-full rounded-full"></div>
                        </div>
                    </div>

                </div>

                <BottomNav active="home" />
            </div>
        </div>
    );
};

export default Diagnostics;
