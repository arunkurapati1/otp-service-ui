export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  // Remove all non-digit characters for validation
  const cleanPhone = phone.replace(/\D/g, '');
  // Check if it's between 10-15 digits (international format)
  return cleanPhone.length >= 10 && cleanPhone.length <= 15;
};

export const validateIdentifier = (identifier: string): { isValid: boolean; type: 'email' | 'phone' | null } => {
  const trimmed = identifier.trim();
  
  if (!trimmed) {
    return { isValid: false, type: null };
  }
  
  if (validateEmail(trimmed)) {
    return { isValid: true, type: 'email' };
  }
  
  if (validatePhone(trimmed)) {
    return { isValid: true, type: 'phone' };
  }
  
  return { isValid: false, type: null };
};

export const validateOTP = (otp: string): boolean => {
  // OTP should be exactly 6 digits
  return /^\d{6}$/.test(otp);
};

export const formatPhone = (phone: string): string => {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Format US phone numbers (assuming 10-digit US format)
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  
  return phone; // Return as-is if not a standard format
};