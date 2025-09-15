export interface OTPRequest {
  identifier: string;
}

export interface OTPValidationRequest {
  identifier: string;
  otp: string;
}

export interface APIResponse {
  status: string;
  message: string;
}

export type Step = 'identifier' | 'verification' | 'success';

export interface OTPState {
  step: Step;
  identifier: string;
  otp: string;
  loading: boolean;
  error: string | null;
  resendCooldown: number;
}