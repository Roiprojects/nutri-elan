export const MAX_PACK_QTY = 20;
export const MAX_GIFT_NOTE_LEN = 140;
export const GIFT_NOTE_STORAGE_KEY = 'nutrielan_gift_note_v1';

export interface FieldValidation {
  valid: boolean;
  error: string | null;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const NAME_REGEX = /^[a-zA-Z][a-zA-Z\s.'-]{1,59}$/;
const CITY_STATE_REGEX = /^[a-zA-Z][a-zA-Z\s.-]{1,49}$/;
const INDIAN_PIN_REGEX = /^[1-9][0-9]{5}$/;
const COUPON_REGEX = /^[A-Z0-9]{3,16}$/;

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateFullName(raw: string): FieldValidation {
  const v = raw.trim();
  if (!v) return { valid: false, error: 'Please enter your full name.' };
  if (v.length < 2) return { valid: false, error: 'Name must be at least 2 characters.' };
  if (!NAME_REGEX.test(v)) {
    return { valid: false, error: 'Use letters and spaces only (no numbers or symbols).' };
  }
  return { valid: true, error: null };
}

export function validateEmail(raw: string): FieldValidation {
  const v = raw.trim();
  if (!v) return { valid: false, error: 'Please enter your email address.' };
  if (!EMAIL_REGEX.test(v)) {
    return { valid: false, error: 'Enter a valid email like priya@example.com.' };
  }
  return { valid: true, error: null };
}

export function validateIndianPhone(raw: string, optional = false): FieldValidation {
  const v = raw.trim();
  if (!v) {
    return optional
      ? { valid: true, error: null }
      : { valid: false, error: 'Please enter your 10-digit mobile number.' };
  }
  const ten = normalizeIndianPhone(v);
  if (ten.length !== 10 || !/^[6-9]\d{9}$/.test(ten)) {
    return {
      valid: false,
      error: 'Enter a valid 10-digit Indian mobile number (starting with 6–9).',
    };
  }
  return { valid: true, error: null };
}

export function validatePincode(raw: string): FieldValidation {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return { valid: false, error: 'Please enter your 6-digit PIN code.' };
  if (!INDIAN_PIN_REGEX.test(digits)) {
    return { valid: false, error: 'Enter a valid 6-digit Indian PIN code (e.g. 560050).' };
  }
  return { valid: true, error: null };
}

export function validateAddress(raw: string): FieldValidation {
  const v = raw.trim();
  if (!v) return { valid: false, error: 'Please enter your house/flat number and street.' };
  if (v.length < 8) {
    return {
      valid: false,
      error: 'Add a bit more detail (flat/house no., apartment, and street — min 8 chars).',
    };
  }
  return { valid: true, error: null };
}

export function validateCityOrState(raw: string, label: string): FieldValidation {
  const v = raw.trim();
  if (!v) return { valid: false, error: `Please enter your ${label.toLowerCase()}.` };
  if (!CITY_STATE_REGEX.test(v)) {
    return { valid: false, error: `Enter a valid ${label.toLowerCase()} name.` };
  }
  return { valid: true, error: null };
}

export function validatePassword(raw: string, isSignup = false): FieldValidation {
  if (!raw) return { valid: false, error: 'Please enter your password.' };
  if (isSignup) {
    if (raw.length < 6) {
      return { valid: false, error: 'Password must be at least 6 characters.' };
    }
    if (!/[a-zA-Z]/.test(raw) || !/\d/.test(raw)) {
      return { valid: false, error: 'Include at least 1 letter and 1 number for security.' };
    }
  } else if (raw.length < 4) {
    return { valid: false, error: 'Password must be at least 4 characters.' };
  }
  return { valid: true, error: null };
}

export function validateCouponInput(raw: string): FieldValidation {
  const v = raw.trim().toUpperCase();
  if (!v) return { valid: false, error: 'Enter a coupon code first (try DASARA10).' };
  if (!COUPON_REGEX.test(v)) {
    return { valid: false, error: 'Coupon codes only use letters and numbers (e.g. DASARA10).' };
  }
  return { valid: true, error: null };
}

export function validateMessage(raw: string): FieldValidation {
  const v = raw.trim();
  if (!v) return { valid: false, error: 'Please write a short message so we can help.' };
  if (v.length < 10) {
    return {
      valid: false,
      error: `Add ${10 - v.length} more character${10 - v.length === 1 ? '' : 's'} so our desk has enough context.`,
    };
  }
  return { valid: true, error: null };
}

export function validateGiftNote(raw: string): FieldValidation {
  if (raw.length > MAX_GIFT_NOTE_LEN) {
    return {
      valid: false,
      error: `Keep your kitchen note within ${MAX_GIFT_NOTE_LEN} characters.`,
    };
  }
  return { valid: true, error: null };
}
