/* ================================
  Name Validation
================================ */

export const validateRegisterName = (name) => {
  if (!name?.trim()) return "Name is required";

  const value = name.trim();

  if (value.length < 3) {
    return "Name must be at least 3 characters";
  }

  if (value.length > 50) {
    return "Name cannot exceed 50 characters";
  }

  if (!/^[a-zA-Z\u0600-\u06FF\s'-]+$/.test(value)) {
    return "Name can only contain letters";
  }

  return "";
};

/* ================================
  Email Validation
================================ */

export const validateRegisterEmail = (email) => {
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
  Phone Validation
================================ */

export const validateRegisterPhone = (phone) => {
  if (!phone?.trim()) return "Phone number is required";

  const normalizedPhone = phone.trim().replace(/[\s-]/g, "");

  const phoneRegex = /^(?:\+20|0020|20)?01[0125]\d{8}$/;

  if (!phoneRegex.test(normalizedPhone)) {
    return "Please enter a valid Egyptian phone number";
  }

  return "";
};

/* ================================
  Password Validation
================================ */

export const validateRegisterPassword = (password) => {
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

export const validateConfirmPassword = (confirmPassword, password) => {
  if (!confirmPassword) return "Please confirm your password";

  if (confirmPassword !== password) {
    return "Passwords do not match";
  }

  return "";
};

/* ================================
  Complete Register Form Validation
================================ */

export const validateRegisterForm = (formData) => {
  const errors = {
    name: validateRegisterName(formData.name),
    email: validateRegisterEmail(formData.email),
    phone: validateRegisterPhone(formData.phone),
    password: validateRegisterPassword(formData.password),
    confirmPassword: validateConfirmPassword(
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
