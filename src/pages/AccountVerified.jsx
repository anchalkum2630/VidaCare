import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Header from '../components/Header';
import Button from '../components/Button';

const AccountVerified = () => {
    const navigate = useNavigate();

    const handleGoProfile = () => {
        // Navigate to dashboard or profile
        navigate('/dashboard');
    };

    return (
        <Layout>
            <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-4 text-xs text-gray-400">
                    <span>9:41</span>
                    <span>Signal/Wifi/Bat</span>
                </div>

                <Header title="Account verified" showBack={true} onBack={() => navigate(-1)} />

                <div className="flex-1 flex flex-col items-center justify-center -mt-20">
                    <h2 className="text-3xl text-primary font-normal mb-12 tracking-wide">VIDACARE INC</h2>

                    <div className="text-gray-500 text-center max-w-xs leading-relaxed mb-12">
                        <p>Your account has been verified!</p>
                        <p>Welcome to VIDACARE Repair</p>
                    </div>

                    <Button onClick={handleGoProfile}>Go to Profile</Button>
                </div>
            </div>
        </Layout>
    );
};

export default AccountVerified;
