/**
 * Form validation utilities
 */

export interface ValidationError {
  field: string;
  message: string;
}

export const validateEmail = (email: string): string | null => {
  if (!email.trim()) return 'Email is required';
  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(email)) return 'Please enter a valid email address';
  return null;
};

export const validatePassword = (password: string): string | null => {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  return null;
};

export const validateName = (name: string): string | null => {
  if (!name.trim()) return 'Name is required';
  if (name.trim().length < 2) return 'Name must be at least 2 characters';
  if (name.trim().length > 100) return 'Name cannot exceed 100 characters';
  return null;
};

export const validateLoginForm = (
  email: string,
  password: string
): ValidationError[] => {
  const errors: ValidationError[] = [];
  const emailError = validateEmail(email);
  if (emailError) errors.push({ field: 'email', message: emailError });
  const passwordError = validatePassword(password);
  if (passwordError) errors.push({ field: 'password', message: passwordError });
  return errors;
};

export const validateRegisterForm = (
  name: string,
  email: string,
  password: string
): ValidationError[] => {
  const errors: ValidationError[] = [];
  const nameError = validateName(name);
  if (nameError) errors.push({ field: 'name', message: nameError });
  const emailError = validateEmail(email);
  if (emailError) errors.push({ field: 'email', message: emailError });
  const passwordError = validatePassword(password);
  if (passwordError) errors.push({ field: 'password', message: passwordError });
  return errors;
};

export const validateLeadForm = (
  name: string,
  email: string,
  source: string
): ValidationError[] => {
  const errors: ValidationError[] = [];
  const nameError = validateName(name);
  if (nameError) errors.push({ field: 'name', message: nameError });
  const emailError = validateEmail(email);
  if (emailError) errors.push({ field: 'email', message: emailError });
  if (!source) errors.push({ field: 'source', message: 'Source is required' });
  return errors;
};
