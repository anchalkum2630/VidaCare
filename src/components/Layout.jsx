import React from 'react';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex justify-center">
            <div className="w-full max-w-md bg-white min-h-screen flex flex-col relative shadow-xl">
                {children}
            </div>
        </div>
    );
};

export default Layout;
