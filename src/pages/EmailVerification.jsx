import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Header from '../components/Header';
import Button from '../components/Button';

const EmailVerification = () => {
    const navigate = useNavigate();

    const handleCheckStatus = () => {
        // In a real app this would check API, for now mock success
        navigate('/account-verified');
    };

    return (
        <Layout>
            <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-4 text-xs text-gray-400">
                    <span>9:41</span>
                    <span>Signal/Wifi/Bat</span>
                </div>

                <Header title="Account verification" showBack={true} onBack={() => navigate(-1)} />

                <div className="flex-1 flex flex-col items-center justify-center -mt-20">
                    <h2 className="text-3xl text-primary font-normal mb-12 tracking-wide">VIDACARE INC</h2>

                    <p className="text-gray-500 text-center max-w-xs leading-relaxed mb-12">
                        We have sent you an email to verify your account. Please check and confirm the details.
                    </p>

                    <Button onClick={handleCheckStatus}>Check the status</Button>
                </div>
            </div>
        </Layout>
    );
};

export default EmailVerification;
