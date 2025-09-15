import React, { useState } from 'react';
import { IdentifierInput } from './components/IdentifierInput';
import { OTPVerification } from './components/OTPVerification';
import { SuccessMessage } from './components/SuccessMessage';
import { useOTPService } from './hooks/useOTPService';
import { Step } from './types';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('identifier');
  const [identifier, setIdentifier] = useState('');
  const { loading, error, clearError, sendOTP, resendOTP, validateOTP } = useOTPService();

  const handleSendOTP = async (newIdentifier: string) => {
    try {
      await sendOTP(newIdentifier);
      setIdentifier(newIdentifier);
      setCurrentStep('verification');
    } catch (err) {
      // Error is already handled in the hook
    }
  };

  const handleResendOTP = async () => {
    try {
      await resendOTP(identifier);
    } catch (err) {
      // Error is already handled in the hook
    }
  };

  const handleVerifyOTP = async (otp: string) => {
    try {
      await validateOTP(identifier, otp);
      setCurrentStep('success');
    } catch (err) {
      // Error is already handled in the hook
    }
  };

  const handleBack = () => {
    setCurrentStep('identifier');
    clearError();
  };

  const handleReset = () => {
    setCurrentStep('identifier');
    setIdentifier('');
    clearError();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
          {currentStep === 'identifier' && (
            <IdentifierInput
              onSubmit={handleSendOTP}
              loading={loading}
              error={error}
            />
          )}
          
          {currentStep === 'verification' && (
            <OTPVerification
              identifier={identifier}
              onVerify={handleVerifyOTP}
              onResend={handleResendOTP}
              onBack={handleBack}
              loading={loading}
              error={error}
            />
          )}
          
          {currentStep === 'success' && (
            <SuccessMessage onReset={handleReset} />
          )}
        </div>
        
        <div className="text-center mt-6 text-sm text-gray-500">
          <p>Secure verification powered by OTP Service</p>
        </div>
      </div>
    </div>
  );
}

export default App;