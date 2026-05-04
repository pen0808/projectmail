export type ErrorCode =
  | 'AUTH_INVALID_CREDENTIALS'
  | 'AUTH_EMAIL_NOT_CONFIRMED'
  | 'AUTH_SESSION_EXPIRED'
  | 'AUTH_REQUIRED'
  | 'AUTH_FAILED'
  | 'AI_TIMEOUT'
  | 'AI_RATE_LIMIT'
  | 'AI_FAILED'
  | 'AI_EMPTY_OUTPUT'
  | 'VALIDATION_FAILED'
  | 'DB_SAVE_FAILED'
  | 'DB_FETCH_FAILED'
  | 'DB_PERMISSION_DENIED'
  | 'NETWORK_OFFLINE'
  | 'NETWORK_TIMEOUT'
  | 'UNKNOWN_ERROR';

export type ApiErrorResponse = {
  error: {
    code: ErrorCode;
    message: string;
  };
};

export const ERROR_MESSAGES: Record<ErrorCode, string> = {
  AUTH_INVALID_CREDENTIALS: 'Incorrect email or password.',
  AUTH_EMAIL_NOT_CONFIRMED: 'Please confirm your email.',
  AUTH_SESSION_EXPIRED: 'Your session has expired. Please log in again.',
  AUTH_REQUIRED: 'Please log in to continue.',
  AUTH_FAILED: 'Sign-in failed. Please try again.',

  AI_TIMEOUT: 'Generation is taking longer than usual. Please try again.',
  AI_RATE_LIMIT: "We're experiencing high demand. Please try again shortly.",
  AI_FAILED: 'We could not generate your sequence. Try again.',
  AI_EMPTY_OUTPUT: 'Incomplete output. Please retry.',

  VALIDATION_FAILED: 'Please check your input fields.',

  DB_SAVE_FAILED: 'We could not save your data. Try again.',
  DB_FETCH_FAILED: 'We could not load your data.',
  DB_PERMISSION_DENIED: 'You do not have permission to perform this action.',

  NETWORK_OFFLINE: 'You appear to be offline. Check your connection and try again.',
  NETWORK_TIMEOUT: 'The request timed out. Please try again.',

  UNKNOWN_ERROR: 'Something went wrong. Please try again.'
};

export function createError(code: ErrorCode, message?: string): ApiErrorResponse {
  return {
    error: {
      code,
      message: message || ERROR_MESSAGES[code]
    }
  };
}

export type AsyncState<T> = {
  data?: T;
  loading: boolean;
  error?: ErrorCode;
};
