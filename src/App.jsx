import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import EnterMobile from './pages/EnterMobile';
import VerifyOTP from './pages/VerifyOTP';
import CompleteDetails from './pages/CompleteDetails';
import EmailVerification from './pages/EmailVerification';
import AccountVerified from './pages/AccountVerified';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Diagnostics from './pages/Diagnostics';
import TestResult from './pages/TestResult';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/mobile" element={<EnterMobile />} />
      <Route path="/verify" element={<VerifyOTP />} />
      <Route path="/details" element={<CompleteDetails />} />
      <Route path="/email-verify" element={<EmailVerification />} />
      <Route path="/account-verified" element={<AccountVerified />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/diagnostics" element={<Diagnostics />} />
      <Route path="/results" element={<TestResult />} />
    </Routes>
  );
}

export default App;
