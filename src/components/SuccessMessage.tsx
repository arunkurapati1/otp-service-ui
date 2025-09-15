import React from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';

interface SuccessMessageProps {
  onReset: () => void;
}

export const SuccessMessage: React.FC<SuccessMessageProps> = ({ onReset }) => {
  return (
    <div className="w-full max-w-md mx-auto text-center">
      <div className="mb-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Verification Successful!</h1>
        <p className="text-gray-600 mb-8">
          Your identity has been successfully verified. You can now proceed with your account.
        </p>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
        <div className="flex items-center justify-center text-green-700">
          <CheckCircle2 className="h-5 w-5 mr-2" />
          <span className="font-medium">OTP Verified Successfully</span>
        </div>
      </div>

      <button
        onClick={onReset}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors flex items-center justify-center"
      >
        <RotateCcw className="h-5 w-5 mr-2" />
        Verify Another Identity
      </button>
    </div>
  );
};