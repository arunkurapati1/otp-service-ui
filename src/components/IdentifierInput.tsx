import React, { useState, useEffect } from 'react';
import { Mail, Phone, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { validateIdentifier, formatPhone } from '../utils/validation';

interface IdentifierInputProps {
  onSubmit: (identifier: string) => void;
  loading: boolean;
  error: string | null;
}

export const IdentifierInput: React.FC<IdentifierInputProps> = ({
  onSubmit,
  loading,
  error,
}) => {
  const [identifier, setIdentifier] = useState('');
  const [validationState, setValidationState] = useState<{
    isValid: boolean;
    type: 'email' | 'phone' | null;
  }>({ isValid: false, type: null });

  useEffect(() => {
    if (identifier) {
      const validation = validateIdentifier(identifier);
      setValidationState(validation);
    } else {
      setValidationState({ isValid: false, type: null });
    }
  }, [identifier]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validationState.isValid && !loading) {
      onSubmit(identifier.trim());
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setIdentifier(value);
  };

  const getPlaceholder = () => {
    return 'Enter email or phone number';
  };

  const getIcon = () => {
    if (validationState.type === 'email') {
      return <Mail className="h-5 w-5 text-blue-500" />;
    }
    if (validationState.type === 'phone') {
      return <Phone className="h-5 w-5 text-blue-500" />;
    }
    return <Mail className="h-5 w-5 text-gray-400" />;
  };

  const displayValue = validationState.type === 'phone' ? formatPhone(identifier) : identifier;

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Send className="h-8 w-8 text-blue-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Verify Your Identity</h1>
        <p className="text-gray-600">
          Enter your email or phone number to receive a verification code
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="identifier" className="block text-sm font-medium text-gray-700 mb-2">
            Email or Phone Number
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              {getIcon()}
            </div>
            <input
              type="text"
              id="identifier"
              value={displayValue}
              onChange={handleInputChange}
              placeholder={getPlaceholder()}
              className={`block w-full pl-12 pr-12 py-3 border rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                identifier && !validationState.isValid
                  ? 'border-red-300 bg-red-50'
                  : identifier && validationState.isValid
                  ? 'border-green-300 bg-green-50'
                  : 'border-gray-300 bg-white'
              }`}
              disabled={loading}
              autoComplete="off"
            />
            {identifier && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                {validationState.isValid ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-red-500" />
                )}
              </div>
            )}
          </div>
          {identifier && !validationState.isValid && (
            <p className="mt-1 text-sm text-red-600">
              Please enter a valid email address or phone number
            </p>
          )}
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
          disabled={!validationState.isValid || loading}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
              Sending...
            </>
          ) : (
            <>
              <Send className="h-5 w-5 mr-2" />
              Send Verification Code
            </>
          )}
        </button>
      </form>
    </div>
  );
};