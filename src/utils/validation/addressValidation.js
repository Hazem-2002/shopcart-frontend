/* ================================
   Reusable Text Validation
================================ */

const validateText = (value, fieldName, { min = 2, max = 100 } = {}) => {
  if (!value?.trim()) return `${fieldName} is required`;

  const text = value.trim();

  if (text.length < min) {
    return `${fieldName} must be at least ${min} characters`;
  }

  if (text.length > max) {
    return `${fieldName} cannot exceed ${max} characters`;
  }

  return "";
};

/* ================================
   Name Validation
================================ */

const validateNameField = (name, fieldName) => {
  if (!name?.trim()) return `${fieldName} is required`;

  const value = name.trim();

  if (value.length < 3) {
    return `${fieldName} must be at least 3 characters`;
  }

  if (value.length > 50) {
    return `${fieldName} cannot exceed 50 characters`;
  }

  if (!/^[a-zA-Z\u0600-\u06FF\s'-]+$/.test(value)) {
    return `${fieldName} can only contain letters`;
  }

  return "";
};

// First Name Validation
export const validateFirstName = (firstName) => {
  return validateNameField(firstName, "First name");
};

// Last Name Validation
export const validateLastName = (lastName) => {
  return validateNameField(lastName, "Last name");
};

/* ================================
   Email Validation
================================ */

export const validateAddressEmail = (email) => {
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

export const validateAddressPhone = (phone) => {
  if (!phone?.trim()) return "Phone number is required";

  const normalizedPhone = phone.trim().replace(/[\s-]/g, "");

  const phoneRegex = /^(?:\+20|0020|20)?01[0125]\d{8}$/;

  if (!phoneRegex.test(normalizedPhone)) {
    return "Please enter a valid Egyptian phone number";
  }

  return "";
};

/* ================================
   Address Title Validation
================================ */

export const validateAddressTitle = (title) => {
  return validateText(title, "Address title", {
    min: 2,
    max: 30,
  });
};

/* ================================
   Country Validation
================================ */

export const validateCountry = (country) => {
  if (!country?.trim()) return "Please select a country";

  return "";
};

/* ================================
   City Validation
================================ */

export const validateCity = (city) => {
  return validateText(city, "City", {
    min: 2,
    max: 60,
  });
};

/* ================================
   District Validation
================================ */

export const validateDistrict = (district) => {
  return validateText(district, "District", {
    min: 2,
    max: 80,
  });
};

/* ================================
   Street Validation
================================ */

export const validateStreet = (street) => {
  return validateText(street, "Street address", {
    min: 3,
    max: 150,
  });
};

/* ================================
   Building Validation
================================ */

export const validateBuilding = (building) => {
  return validateText(building, "Building", {
    min: 1,
    max: 50,
  });
};

/* ================================
   Apartment Validation
================================ */

export const validateApartment = (apartment) => {
  if (!apartment?.trim()) return "Apartment is required";

  if (apartment.trim().length > 30) {
    return "Apartment cannot exceed 30 characters";
  }

  return "";
};

/* ================================
   Floor Validation
================================ */

export const validateFloor = (floor) => {
  if (!floor?.trim()) return "Floor is required";

  if (floor.trim().length > 20) {
    return "Floor cannot exceed 20 characters";
  }

  return "";
};

/* ================================
   Postal Code Validation
================================ */

export const validatePostalCode = (postalCode) => {
  if (!postalCode?.trim()) return "Postal code is required";

  const value = postalCode.trim();

  if (!/^[a-zA-Z0-9][a-zA-Z0-9\s-]{1,10}[a-zA-Z0-9]$/.test(value)) {
    return "Please enter a valid postal code";
  }

  return "";
};

/* ================================
   Complete Address Form Validation
================================ */

export const validateAddressForm = (formData) => {
  const errors = {
    title: validateAddressTitle(formData.title),
    first_name: validateFirstName(formData.first_name),
    last_name: validateLastName(formData.last_name),
    phone_number: validateAddressPhone(formData.phone_number),
    email: validateAddressEmail(formData.email),
    country: validateCountry(formData.country),
    city: validateCity(formData.city),
    district: validateDistrict(formData.district),
    street: validateStreet(formData.street),
    building: validateBuilding(formData.building),
    apartment: validateApartment(formData.apartment),
    floor: validateFloor(formData.floor),
    postal_code: validatePostalCode(formData.postal_code),
  };

  const isValid = Object.values(errors).every((error) => !error);

  return {
    errors,
    isValid,
  };
};
