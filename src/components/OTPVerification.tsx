import React, { useState, useRef, useEffect } from 'react';
import { Shield, RotateCcw, AlertCircle, ArrowLeft } from 'lucide-react';
import { validateOTP } from '../utils/validation';
import { useResendTimer } from '../hooks/useResendTimer';

interface OTPVerificationProps {
  identifier: string;
  onVerify: (otp: string) => void;
  onResend: () => void;
  onBack: () => void;
  loading: boolean;
  error: string | null;
}

export const OTPVerification: React.FC<OTPVerificationProps> = ({
  identifier,
  onVerify,
  onResend,
  onBack,
  loading,
  error,
}) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isValid, setIsValid] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const { timeLeft, canResend, startTimer } = useResendTimer(30);

  useEffect(() => {
    // Start the initial timer when component mounts
    startTimer();
  }, [startTimer]);

  useEffect(() => {
    const otpString = otp.join('');
    setIsValid(validateOTP(otpString));
  }, [otp]);

  const handleInputChange = (index: number, value: string) => {
    // Only allow digits
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    const digits = pastedData.replace(/\D/g, '').slice(0, 6);
    
    if (digits.length > 0) {
      const newOtp = [...otp];
      for (let i = 0; i < digits.length && i < 6; i++) {
        newOtp[i] = digits[i];
      }
      setOtp(newOtp);
      
      // Focus the next empty input or the last input
      const nextIndex = Math.min(digits.length, 5);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid && !loading) {
      onVerify(otp.join(''));
    }
  };

  const handleResend = () => {
    if (canResend) {
      onResend();
      startTimer();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const maskIdentifier = (identifier: string) => {
    if (identifier.includes('@')) {
      const [localPart, domain] = identifier.split('@');
      const maskedLocal = localPart.length > 2 
        ? `${localPart[0]}${'*'.repeat(localPart.length - 2)}${localPart[localPart.length - 1]}`
        : localPart;
      return `${maskedLocal}@${domain}`;
    } else {
      // Phone number
      const digits = identifier.replace(/\D/g, '');
      if (digits.length >= 4) {
        return `${'*'.repeat(digits.length - 4)}${digits.slice(-4)}`;
      }
      return identifier;
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Enter Verification Code</h1>
        <p className="text-gray-600">
          We've sent a 6-digit code to<br />
          <span className="font-medium text-gray-900">{maskIdentifier(identifier)}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
            Verification Code
          </label>
          <div className="flex justify-center space-x-2 mb-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                value={digit}
                onChange={(e) => handleInputChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={index === 0 ? handlePaste : undefined}
                className="w-12 h-12 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                disabled={loading}
              />
            ))}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={!isValid || loading}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
              Verifying...
            </>
          ) : (
            'Verify Code'
          )}
        </button>

        <div className="text-center space-y-4">
          <div className="text-sm text-gray-600">
            Didn't receive the code?
          </div>
          
          <button
            type="button"
            onClick={handleResend}
            disabled={!canResend || loading}
            className="text-blue-600 hover:text-blue-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center mx-auto"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            {canResend ? 'Resend Code' : `Resend in ${formatTime(timeLeft)}`}
          </button>

          <button
            type="button"
            onClick={onBack}
            disabled={loading}
            className="text-gray-600 hover:text-gray-700 font-medium disabled:opacity-50 transition-colors flex items-center justify-center mx-auto"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Change Contact Info
          </button>
        </div>
      </form>
    </div>
  );
};