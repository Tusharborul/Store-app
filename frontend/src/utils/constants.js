export const APP_NAME = 'LocalDukaan';

export const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>_\-+=[\]\\;/]).{8,16}$/;

export const ROLE_LABELS = {
  admin: 'Admin',
  user: 'Customer',
  store_owner: 'Dukaan Owner',
};

export function formatRole(role) {
  return ROLE_LABELS[role] || role;
}

export function getDefaultRoute(role) {
  if (role === 'admin') return '/admin';
  if (role === 'store_owner') return '/owner';
  return '/stores';
}

export const DATE_FMT = {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
};
