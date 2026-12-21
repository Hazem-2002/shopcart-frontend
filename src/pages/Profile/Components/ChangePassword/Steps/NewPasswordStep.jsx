import React, { useState } from "react";
import { useDispatch } from "react-redux";

// Icons
import { Lock, ShieldCheck, Save } from "lucide-react";

// Components
import Password from "../../../../../components/UI/Password";
import Button from "../../../../../components/UI/Button";

// Thunks && Actions
import { logoutUser } from "../../../../../features/auth/authSlice";
import { resetPassword } from "../../../../../features/auth/thunks/resetPassword";

// utils
import { validateResetPasswordForm } from "../../../../../utils/validation/resetPasswordValidation";

// toast
import { toast } from "react-toastify";

const NewPasswordStep = ({ handleStepTransition }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({ password: "", confirmPassword: "" });

  const [isLoading, setIsLoading] = useState(false);

  // Reset Password
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { errors: validationErrors, isValid } =
      validateResetPasswordForm(formData);

    setErrors(validationErrors);

    if (!isValid) return;

    setIsLoading(true);

    try {
      await dispatch(resetPassword(formData)).unwrap();
      handleStepTransition(1);
      toast.success("Your password has been Changed successfully!");

      setTimeout(() => {
        dispatch(logoutUser());
      }, 2000);
    } catch (error) {
      toast.error(error.message || "Failed to change password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 sm:gap-6">
      {/* Password Fields */}
      <div className="flex flex-col gap-5.5 py-5 sm:py-6 border-y border-border">
        {/* Password */}
        <Password
          id="password"
          label="Password"
          helperText={errors.password}
          error={errors.password}
          placeholder="Enter your password"
          startIcon={
            <Lock className="!size-3.5 sm:!size-4 text-text-placeholder" />
          }
          required={true}
          disabled={false}
          labelClassName=""
          helperTextClassName=""
          className="!h-10 !rounded-full"
          value={formData.password}
          onChange={(event) => {
            setErrors({ ...errors, password: "" });
            setFormData({ ...formData, password: event.target.value });
          }}
        />

        {/* Confirm Password */}
        <Password
          id="confirmPassword"
          label="Confirm Password"
          helperText={errors.confirmPassword}
          error={errors.confirmPassword}
          placeholder="Confirm your password"
          startIcon={
            <ShieldCheck className="!size-3.5 sm:!size-4 text-text-placeholder" />
          }
          required={true}
          disabled={false}
          labelClassName=""
          helperTextClassName=""
          className="!h-10 !rounded-full"
          value={formData.confirmPassword}
          onChange={(event) => {
            setErrors({ ...errors, confirmPassword: "" });
            setFormData({
              ...formData,
              confirmPassword: event.target.value,
            });
          }}
        />
      </div>

      {/* Submit */}
      <div className="flex w-full flex-col-reverse gap-2.5 sm:flex-row sm:justify-end sm:gap-3">
        <Button
          type="button"
          variant="outlined"
          onClick={() => handleStepTransition(-1)}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          startIcon={<Save className="!size-3.5 sm:!size-4" />}
          loading={isLoading}
        >
          <span className="whitespace-nowrap">Update Password</span>
        </Button>
      </div>
    </form>
  );
};

export default React.memo(NewPasswordStep);
