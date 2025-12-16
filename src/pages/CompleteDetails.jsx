import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Header from '../components/Header';
import Button from '../components/Button';
import Input from '../components/Input';

const CompleteDetails = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        address: 'address',
        phone: '+1-2432352232',
    });

    const handleChange = (e, field) => {
        setFormData(prev => ({ ...prev, [field]: e.target.value }));
    };

    const handleNext = () => {
        navigate('/email-verify');
    };

    return (
        <Layout>
            {/* Header Section */}
            <div className="bg-primary px-6 pt-12 pb-16 rounded-b-[3rem] shadow-lg relative z-10 w-full mb-8">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-white/50 text-sm font-light italic">9:41</span>
                    <div className="flex gap-2">
                        <div className="w-4 h-4 bg-white/20 rounded-full"></div>
                        <div className="w-4 h-4 bg-white/20 rounded-full"></div>
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-white mb-2">Complete the details</h1>
                <div className="flex items-center gap-2 text-white">
                    <span className="text-sm font-medium opacity-90">Already have an Account?</span>
                    <button onClick={() => navigate('/')} className="text-sm font-bold hover:underline">Login</button>
                </div>
            </div>

            <div className="px-6 flex flex-col gap-6 flex-1">
                <Input
                    label="Address"
                    value={formData.address}
                    onChange={(e) => handleChange(e, 'address')}
                />
                <Input
                    label="Phone number"
                    value={formData.phone}
                    onChange={(e) => handleChange(e, 'phone')}
                />

                <div className="mt-8">
                    <Button onClick={handleNext}>Next &rarr;</Button>
                </div>

                <div className="mt-4 text-center">
                    <p className="text-gray-500 text-sm">I'm agree with Terms and Privacy Policy</p>
                </div>
            </div>
        </Layout>
    );
};

export default CompleteDetails;
