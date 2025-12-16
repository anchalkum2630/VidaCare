import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Input from '../components/Input';
import Button from '../components/Button';
import SocialLogin from '../components/SocialLogin';

const SignUp = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: 'John Doe',
        email: 'johndoe@gmail.com',
        password: '',
    });

    const handleChange = (e, field) => {
        setFormData(prev => ({ ...prev, [field]: e.target.value }));
    };

    const handleSignUp = () => {
        navigate('/mobile');
    };

    return (
        <Layout>
            {/* Header Section */}
            <div className="bg-primary px-6 pt-12 pb-16 rounded-b-[3rem] shadow-lg relative z-10 w-full">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-white/50 text-sm font-light italic">9:41</span>
                    <div className="flex gap-2">
                        <div className="w-4 h-4 bg-white/20 rounded-full"></div>
                        <div className="w-4 h-4 bg-white/20 rounded-full"></div>
                    </div>
                </div>

                <h1 className="text-4xl font-bold text-white mb-2">SignUp</h1>
                <div className="flex items-center gap-2 text-white">
                    <span className="text-sm font-medium opacity-90">Already have an Account?</span>
                    <Link to="#" className="text-sm font-bold hover:underline">Login</Link>
                </div>
            </div>

            {/* Form Section */}
            <div className="px-6 mt-8 flex flex-col gap-5 flex-1">
                <Input
                    label="Name"
                    value={formData.name}
                    onChange={(e) => handleChange(e, 'name')}
                />
                <Input
                    label="Email"
                    value={formData.email}
                    onChange={(e) => handleChange(e, 'email')}
                />
                <Input
                    label="Password"
                    type="password"
                    value=".................." // Hardcoded for visual match or normal binding
                    onChange={(e) => handleChange(e, 'password')}
                />

                <div className="mt-4">
                    <Button onClick={handleSignUp}>SignUp</Button>
                </div>

                <div className="flex items-center gap-4 my-6">
                    <div className="h-[1px] bg-gray-200 flex-1"></div>
                    <span className="text-gray-500 text-sm">Or SignUp using</span>
                    <div className="h-[1px] bg-gray-200 flex-1"></div>
                </div>

                <SocialLogin />
            </div>
        </Layout>
    );
};

export default SignUp;
