export const isValidEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const isValidPhone = (phone: string): boolean => {
  // Format Ivoirien : 10 chiffres commençant souvent par 01, 05, 07
  const re = /^(01|05|07)\d{8}$/;
  // Format international simple
  const reIntl = /^\+225\d{10}$/;
  return re.test(phone.replace(/\s/g, '')) || reIntl.test(phone.replace(/\s/g, ''));
};