import { useState, useCallback } from 'react';
import { OTPRequest, OTPValidationRequest, APIResponse } from '../types';

const BASE_URL = 'http://localhost:8080/api/otp';

export const useOTPService = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const handleAPICall = async (url: string, data: any): Promise<APIResponse> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || `HTTP error! status: ${response.status}`);
      }

      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const sendOTP = useCallback(async (identifier: string): Promise<APIResponse> => {
    return handleAPICall(`${BASE_URL}/send`, { identifier });
  }, []);

  const resendOTP = useCallback(async (identifier: string): Promise<APIResponse> => {
    return handleAPICall(`${BASE_URL}/resend`, { identifier });
  }, []);

  const validateOTP = useCallback(async (identifier: string, otp: string): Promise<APIResponse> => {
    return handleAPICall(`${BASE_URL}/validate`, { identifier, otp });
  }, []);

  return {
    loading,
    error,
    clearError,
    sendOTP,
    resendOTP,
    validateOTP,
  };
};