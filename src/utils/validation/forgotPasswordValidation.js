/* ================================
  Email Validation
================================ */

export const validateForgotPasswordEmail = (email) => {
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
  Complete Forgot Password Form Validation
================================ */

export const validateForgotPasswordForm = (formData) => {
  const errors = {
    email: validateForgotPasswordEmail(formData.email),
  };

  const isValid = Object.values(errors).every((error) => !error);

  return {
    errors,
    isValid,
  };
};
