/* ================================
  Password Validation
================================ */

export const validateResetPassword = (password) => {
  if (!password) return "Password is required";

  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }

  if (password.length > 64) {
    return "Password cannot exceed 64 characters";
  }

  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter";
  }

  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter";
  }

  if (!/\d/.test(password)) {
    return "Password must contain at least one number";
  }

  return "";
};

/* ================================
  Confirm Password Validation
================================ */

export const validateResetConfirmPassword = (confirmPassword, password) => {
  if (!confirmPassword) return "Please confirm your password";

  if (confirmPassword !== password) {
    return "Passwords do not match";
  }

  return "";
};

/* ================================
  Complete Reset Password Form Validation
================================ */

export const validateResetPasswordForm = (formData) => {
  const errors = {
    password: validateResetPassword(formData.password),
    confirmPassword: validateResetConfirmPassword(
      formData.confirmPassword,
      formData.password,
    ),
  };

  const isValid = Object.values(errors).every((error) => !error);

  return {
    errors,
    isValid,
  };
};
