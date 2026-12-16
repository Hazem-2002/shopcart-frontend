/* ================================
  Email Validation
================================ */

export const validateLoginEmail = (email) => {
  if (!email?.trim()) return "Email is required";

  const value = email.trim();

  if (/\s/.test(value)) {
    return "Email cannot contain spaces";
  }

  const emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)+$/;

  if (!emailRegex.test(value)) {
    return "Please enter a valid email address";
  }

  return "";
};

/* ================================
  Password Validation
================================ */

export const validateLoginPassword = (password) => {
  if (!password) return "Password is required";

  return "";
};

/* ================================
  Complete Login Form Validation
================================ */

export const validateLoginForm = (formData) => {
  const errors = {
    email: validateLoginEmail(formData.email),
    password: validateLoginPassword(formData.password),
  };

  const isValid = Object.values(errors).every((error) => !error);

  return {
    errors,
    isValid,
  };
};
