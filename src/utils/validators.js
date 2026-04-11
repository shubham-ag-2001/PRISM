/**
 * validators.js — Input validation utilities
 * @module utils/validators
 */

/** PAN format: 5 letters + 4 digits + 1 letter (uppercase) */
export function isValidPAN(pan) {
  return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan.trim().toUpperCase());
}

/** Aadhaar: 12 digits (Verhoeff checksum omitted for front-end; done on API) */
export function isValidAadhaar(aadhaar) {
  return /^\d{12}$/.test(aadhaar.replace(/\s/g, ''));
}

/** Indian mobile: 10 digits, starting with 6–9 */
export function isValidPhone(phone) {
  return /^[6-9]\d{9}$/.test(phone.replace(/\D/g, ''));
}

/** Basic email check */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/** Password: 8+ chars, at least 1 uppercase, 1 digit */
export function isValidPassword(pwd) {
  return pwd.length >= 8 && /[A-Z]/.test(pwd) && /\d/.test(pwd);
}

/** Full name: 2+ words, letters only */
export function isValidFullName(name) {
  return /^[a-zA-Z ]{2,}$/.test(name.trim()) && name.trim().split(' ').length >= 2;
}

/**
 * Validates the score fetch form.
 * @param {{ phone: string, aadhaar: string, pan: string }} values
 * @returns {{ [field: string]: string }}  — empty object means valid
 */
export function validateScoreFetchForm(values) {
  const errors = {};

  if (!isValidPhone(values.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!isValidAadhaar(values.aadhaar)) {
    errors.aadhaar = 'Enter a valid 12-digit Aadhaar number.';
  }
  if (!isValidPAN(values.pan)) {
    errors.pan = 'Enter a valid PAN (e.g. ABCDE1234F).';
  }

  return errors;
}

/**
 * Validates the registration form.
 * @param {{ fullName: string, email: string, phone: string, password: string }} values
 * @returns {{ [field: string]: string }}
 */
export function validateRegisterForm(values) {
  const errors = {};

  if (!isValidFullName(values.fullName)) {
    errors.fullName = 'Enter your first and last name (letters only).';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!isValidPhone(values.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!isValidPassword(values.password)) {
    errors.password = 'Password must be 8+ chars with an uppercase letter and a digit.';
  }

  return errors;
}

/**
 * Validates the login form.
 * @param {{ email: string, password: string }} values
 * @returns {{ [field: string]: string }}
 */
export function validateLoginForm(values) {
  const errors = {};

  if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!values.password || values.password.length < 6) {
    errors.password = 'Enter your password.';
  }

  return errors;
}
