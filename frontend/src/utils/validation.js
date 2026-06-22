export const validationRules = {
  name: {
    required: 'Name is required',
    minLength: { value: 20, message: 'Name needs at least 20 characters' },
    maxLength: { value: 60, message: 'Name cannot exceed 60 characters' },
  },
  email: {
    required: 'Email is required',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Enter a valid email address',
    },
  },
  password: {
    required: 'Password is required',
    minLength: { value: 8, message: 'Minimum 8 characters' },
    maxLength: { value: 16, message: 'Maximum 16 characters' },
    validate: (val) => {
      if (!/[A-Z]/.test(val)) return 'Include at least one uppercase letter';
      if (!/[!@#$%^&*(),.?":{}|<>_\-+=[\]\\;/]/.test(val)) {
        return 'Include at least one special character';
      }
      return true;
    },
  },
  address: {
    required: 'Address is required',
    maxLength: { value: 400, message: 'Address cannot exceed 400 characters' },
  },
};

export function classNames(...parts) {
  return parts.filter(Boolean).join(' ');
}
