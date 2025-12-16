import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Header from '../components/Header';
import Input from '../components/Input';
import Button from '../components/Button';

const ForgotPassword = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('johndoe@gmail.com');

    const handleReset = () => {
        // Logic to send reset email
        alert("Reset link sent!");
        navigate('/login');
    };

    return (
        <Layout>
            <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-4 text-xs text-gray-400">
                    <span>9:41</span>
                    <span>Signal/Wifi/Bat</span>
                </div>

                <Header title="" showBack={true} onBack={() => navigate(-1)} />

                <h1 className="text-3xl font-bold text-gray-900 mb-4 mt-[-1rem]">Forgot Password</h1>
                <p className="text-gray-500 mb-8 leading-relaxed">
                    Enter your email address to reset your password
                </p>

                <div className="mb-8">
                    <Input
                        label="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <Button onClick={handleReset}>Reset Password</Button>
            </div>
        </Layout>
    );
};

export default ForgotPassword;
