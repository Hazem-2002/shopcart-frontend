/* ================================
   First Name Validation
================================ */

export const validateEditFirstName = (firstName) => {
  if (!firstName?.trim()) return "First name is required";

  const value = firstName.trim();

  if (value.length < 3) {
    return "First name must be at least 3 characters";
  }

  if (value.length > 50) {
    return "First name cannot exceed 50 characters";
  }

  if (!/^[a-zA-Z\u0600-\u06FF\s'-]+$/.test(value)) {
    return "First name can only contain letters";
  }

  return "";
};

/* ================================
   Last Name Validation
================================ */

export const validateEditLastName = (lastName) => {
  if (!lastName?.trim()) return "Last name is required";

  const value = lastName.trim();

  if (value.length < 3) {
    return "Last name must be at least 3 characters";
  }

  if (value.length > 50) {
    return "Last name cannot exceed 50 characters";
  }

  if (!/^[a-zA-Z\u0600-\u06FF\s'-]+$/.test(value)) {
    return "Last name can only contain letters";
  }

  return "";
};

/* ================================
   Email Validation
================================ */

export const validateEditEmail = (email) => {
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
   Phone Number Validation
================================ */

export const validateEditPhoneNumber = (phoneNumber) => {
  if (!phoneNumber?.trim()) return "";

  const normalizedPhone = phoneNumber.trim().replace(/[\s-]/g, "");

  const phoneRegex = /^(?:\+20|0020|20)?01[0125]\d{8}$/;

  if (!phoneRegex.test(normalizedPhone)) {
    return "Please enter a valid Egyptian phone number";
  }

  return "";
};

/* ================================
   Complete Edit Profile Validation
================================ */

export const validateEditProfileForm = (formData) => {
  const errors = {
    firstName: validateEditFirstName(formData.firstName),
    lastName: validateEditLastName(formData.lastName),
    email: validateEditEmail(formData.email),
    phone: validateEditPhoneNumber(formData.phone),
  };

  const isValid = Object.values(errors).every((error) => !error);

  return {
    errors,
    isValid,
  };
};
