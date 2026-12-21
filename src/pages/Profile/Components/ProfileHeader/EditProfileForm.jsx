import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

// Icons
import { UserRound, Mail, Phone, Save } from "lucide-react";

// Components
import Input from "../../../../components/UI/Input";
import Button from "../../../../components/UI/Button";

// thunks
import { updateCurrentUser } from "../../../../features/auth/thunks/updateCurrentUser";

// utils
import { validateEditProfileForm } from "../../../../utils/validation/editProfileValidation";

// toast
import { toast } from "react-toastify";

const EditProfileForm = ({ user, onCancel }) => {
  const dispatch = useDispatch();
  const initialFormData = () => {
    const [firstName = "", ...lastName] = user
      ? user.name.trim().split(/\s+/)
      : [];

    return {
      firstName,
      lastName: lastName.join(" "),
      email: user?.email || "",
      phone: user?.phone || "",
    };
  };

  const [formData, setFormData] = useState(initialFormData);

  const [isLoading, setIsLoading] = useState(false);

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  // Sync form values when user data changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFormData(initialFormData(user));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const { errors, isValid } = validateEditProfileForm(formData);

    setErrors(errors);

    if (!isValid) return;

    setIsLoading(true);

    try {
      const data = new FormData();

      data.append("name", `${formData.firstName} ${formData.lastName}`.trim());
      data.append("email", formData.email);
      data.append("phone", formData.phone);

      await dispatch(updateCurrentUser(data)).unwrap();

      toast.success("Profile updated successfully.");
      onCancel?.();
    } catch (error) {
      toast.error(
        error.message || "An error occurred while updating your profile.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Form Header */}
      <div className="min-w-0 space-y-1">
        <h2 className="text-sm leading-5 font-bold text-text-primary min-[375px]:text-base sm:text-lg sm:leading-6">
          Edit Profile Information
        </h2>

        <p className="max-w-full text-[11px] leading-relaxed text-text-muted min-[375px]:text-xs sm:text-sm">
          Update your personal details below.
        </p>
      </div>

      {/* Fields */}
      <div className="grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2">
        {/* First Name */}
        <Input
          id="profile-first-name"
          name="firstName"
          label="First Name"
          value={formData.firstName}
          onChange={handleChange}
          placeholder="Enter your first name"
          startIcon={<UserRound />}
          error={Boolean(errors.firstName)}
          helperText={errors.firstName}
          disabled={isLoading}
        />

        {/* Last Name */}
        <Input
          id="profile-last-name"
          name="lastName"
          label="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          placeholder="Enter your last name"
          startIcon={<UserRound />}
          error={Boolean(errors.lastName)}
          helperText={errors.lastName}
          disabled={isLoading}
        />

        {/* Email Address */}
        <Input
          id="profile-email"
          name="email"
          label="Email Address"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email address"
          startIcon={<Mail />}
          error={Boolean(errors.email)}
          helperText={errors.email}
          disabled={isLoading}
        />

        {/* Phone Number */}
        <Input
          id="profile-phone"
          name="phone"
          type="tel"
          label="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
          startIcon={<Phone />}
          error={Boolean(errors.phone)}
          helperText={errors.phone}
          disabled={isLoading}
        />
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-2 mt-6 border-t border-border pt-4 min-[375px]:flex-row min-[375px]:justify-end sm:mt-7">
        <Button
          type="button"
          variant="outlined"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={isLoading}
          loading={isLoading}
          startIcon={<Save className="size-3.5 sm:size-4" />}
        >
          Save Changes
        </Button>
      </div>
    </form>
  );
};

export default React.memo(EditProfileForm);
