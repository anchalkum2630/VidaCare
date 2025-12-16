import React from 'react';
import { Activity } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import Button from '../components/Button';

const TestResult = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex justify-center">
            <div className="w-full max-w-md bg-[#1C1C1E] min-h-screen flex flex-col relative shadow-xl overflow-hidden pb-24 text-white">
                <div className="p-6 pt-12 flex justify-between items-center text-xs text-gray-400 mb-8">
                    <span>9:41</span>
                    <span>Signal/Wifi/Bat</span>
                </div>

                <div className="flex-1 flex flex-col items-center px-6">
                    {/* Circle Chart Mock */}
                    <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
                        {/* SVG Circle Mock */}
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="96" cy="96" r="88" stroke="#3A3A3C" strokeWidth="16" fill="transparent" />
                            <circle cx="96" cy="96" r="88" stroke="#FF7235" strokeWidth="16" fill="transparent" strokeDasharray="552" strokeDashoffset="440" strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <Activity className="text-white w-12 h-12 mb-2" />
                        </div>
                    </div>

                    <p className="text-gray-500 text-sm mb-2">Based on your last test</p>
                    <h2 className="text-2xl font-bold text-center mb-1">You have <span className="underline decoration-[#FF7235]">Low Risk</span> to get</h2>
                    <h2 className="text-2xl font-bold text-center mb-6">cardiovascular Disease</h2>

                    <div className="flex flex-col items-center gap-1 mb-12">
                        <p className="text-gray-400 text-sm">Points: 7</p>
                        <p className="text-gray-400 text-sm">Risk Score: 3%</p>
                    </div>

                    <div className="w-full">
                        <button className="w-full py-4 rounded-full font-bold text-white bg-[#FF7235] hover:bg-opacity-90 transition-colors">TEST AGAIN</button>
                    </div>


                    <div className="w-full bg-[#2C2C2E] rounded-2xl p-6 mt-8">
                        <h3 className="text-white text-sm font-semibold mb-4">Your Last Test:</h3>
                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <Activity size={16} className="text-[#FF7235]" />
                                    <span className="text-xs text-gray-400">Heart rate</span>
                                </div>
                                <p className="text-xl font-bold">67 <span className="text-xs font-normal text-gray-500">bpm</span></p>
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="w-4 h-4 rounded-full border border-[#FF7235]"></div>
                                    <span className="text-xs text-gray-400">Systolic B.P</span>
                                </div>
                                <p className="text-xl font-bold">120 <span className="text-xs font-normal text-gray-500">mm/Hg</span></p>
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="w-4 h-4 rounded-full border border-[#FF7235]"></div>
                                    <span className="text-xs text-gray-400">Total Cholesterol</span>
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="w-4 h-4 rounded-full border border-[#FF7235]"></div>
                                    <span className="text-xs text-gray-400">HDL Cholesterol</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <BottomNav active="home" />
            </div>
        </div>
    );
};

export default TestResult;
