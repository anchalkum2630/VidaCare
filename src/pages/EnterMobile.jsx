import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Header from '../components/Header';
import Button from '../components/Button';
import Keypad from '../components/Keypad';
import { Smartphone } from 'lucide-react';

const EnterMobile = () => {
    const navigate = useNavigate();
    const [mobile, setMobile] = useState('');

    const handleKeyPress = (val) => {
        if (mobile.length < 15) { // Arbitrary max length
            // Format if needed, but for now just raw
            // The mock logic for "(+1) - 243..." is a bit complex for keypad, 
            // I will just append numbers for now or format on render.
            setMobile(prev => prev + val);
        }
    };

    const handleDelete = () => {
        setMobile(prev => prev.slice(0, -1));
    };

    const handleSendOTP = () => {
        navigate('/verify');
    };

    // Basic formatter for display: (+1) - XXXXXXXXXX
    // Assuming user types 1243...
    const formattedDisplay = mobile ? `(+1) - ${mobile}` : '(+1) - ';

    return (
        <Layout>
            <div className="p-6 pb-0 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-4 text-xs text-gray-400">
                    <span>9:41</span>
                    <span>Signal/Wifi/Bat</span>
                </div>

                <Header title="" onBack={() => navigate(-1)} />

                <h2 className="text-2xl font-bold text-gray-900 mb-6 mt-[-1rem]">Enter Mobile Number</h2>

                <div className="mb-auto">
                    <label className="text-xs text-gray-500 font-medium ml-1">Phone Number</label>
                    <div className="relative mt-1">
                        <div className="w-full p-4 pl-12 rounded-xl border border-gray-300 bg-white text-gray-900 text-lg flex items-center h-14">
                            {formattedDisplay || "Start typing..."}
                        </div>
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                            <Smartphone size={24} />
                        </div>
                    </div>
                </div>

                <div className="mt-8 mb-4">
                    <Button onClick={handleSendOTP}>Send OTP</Button>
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

export default EnterMobile;
