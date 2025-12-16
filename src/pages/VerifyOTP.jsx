import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Header from '../components/Header';
import Button from '../components/Button';
import Keypad from '../components/Keypad';

const VerifyOTP = () => {
    const navigate = useNavigate();
    const [otp, setOtp] = useState(['', '', '', '']);

    const handleKeyPress = (val) => {
        // Find first empty slot
        const firstEmptyIndex = otp.findIndex(digit => digit === '');
        if (firstEmptyIndex !== -1) {
            const newOtp = [...otp];
            newOtp[firstEmptyIndex] = val;
            setOtp(newOtp);
        }
    };

    const handleDelete = () => {
        // Find last filled slot
        const lastFilledIndex = [...otp].reverse().findIndex(digit => digit !== '');
        if (lastFilledIndex !== -1) {
            const realIndex = 3 - lastFilledIndex;
            const newOtp = [...otp];
            newOtp[realIndex] = '';
            setOtp(newOtp);
        }
    };

    const handleVerify = () => {
        navigate('/details');
    };

    return (
        <Layout>
            <div className="p-6 pb-0 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-4 text-xs text-gray-400">
                    <span>9:41</span>
                    <span>Signal/Wifi/Bat</span>
                </div>

                <Header title="" onBack={() => navigate(-1)} />

                <h2 className="text-2xl font-bold text-gray-900 mb-8 mt-[-1rem]">Verify OTP</h2>

                <div className="flex gap-4 justify-between max-w-[80%] mx-auto mb-8">
                    {otp.map((digit, idx) => (
                        <div key={idx} className="w-14 h-14 rounded-xl border border-gray-300 flex items-center justify-center text-2xl font-semibold bg-white shadow-sm">
                            {digit}
                        </div>
                    ))}
                </div>

                <div className="text-center mb-auto">
                    <p className="text-gray-500">Didn't Receive the Code? <button className="text-gray-900 font-semibold hover:underline">Resend</button></p>
                </div>

                <div className="mt-8 mb-4">
                    <Button onClick={handleVerify}>Verify OTP</Button>
                </div>
            </div>

            <Keypad
                onKeyPress={handleKeyPress}
                onDelete={handleDelete}
                className="pb-8"
            />
        </Layout>
    );
};

export default VerifyOTP;
