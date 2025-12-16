import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Input from '../components/Input';
import Button from '../components/Button';
import SocialLogin from '../components/SocialLogin';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: 'johndoe@gmail.com',
        password: '',
    });

    const handleChange = (e, field) => {
        setFormData(prev => ({ ...prev, [field]: e.target.value }));
    };

    const handleLogin = () => {
        // Navigate to dashboard or generic home
        alert("Logged in!");
    };

    return (
        <Layout>
            <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-12 text-xs text-gray-400">
                    <span>9:41</span>
                    <span>Signal/Wifi/Bat</span>
                </div>

                <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome Back!</h1>
                <div className="flex items-center gap-2 mb-12">
                    <span className="text-gray-500">Don't have an account?</span>
                    <button onClick={() => navigate('/signup')} className="text-gray-700 font-semibold hover:underline">SignUp</button>
                </div>

                <div className="flex flex-col gap-5 mb-6">
                    <Input
                        label="Email"
                        value={formData.email}
                        onChange={(e) => handleChange(e, 'email')}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={(e) => handleChange(e, 'password')}
                    />
                </div>

                <div className="mt-8 mb-8">
                    <Button onClick={handleLogin}>Login</Button>
                </div>

                <div className="text-center mb-8">
                    <button onClick={() => navigate('/forgot-password')} className="text-gray-700 font-bold hover:underline">Forgot your Password?</button>
                </div>

                <div className="flex items-center gap-4 mb-6">
                    <div className="h-[1px] bg-gray-200 flex-1"></div>
                    <span className="text-gray-500 text-sm">Or Login using</span>
                    <div className="h-[1px] bg-gray-200 flex-1"></div>
                </div>

                <SocialLogin />
            </div>
        </Layout>
    );
};

export default Login;
