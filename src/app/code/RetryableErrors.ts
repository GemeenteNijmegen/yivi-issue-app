// Transient failures worth a retry; anything else (4xx, bad TLS config, 501/505) will not fix itself.
export const TIMEOUT_ERROR_CODES = ['ECONNABORTED', 'ETIMEDOUT'];
export const RETRYABLE_ERROR_CODES = [...TIMEOUT_ERROR_CODES, 'ECONNRESET', 'ECONNREFUSED'];
export const RETRYABLE_HTTP_STATUSES = [429, 500, 502, 503, 504];


export function isRetryableError(error: any): boolean {
  return RETRYABLE_ERROR_CODES.includes(error?.code) || RETRYABLE_HTTP_STATUSES.includes(error?.response?.status);
}
