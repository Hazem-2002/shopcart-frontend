import React, { useState } from "react";
import { useDispatch } from "react-redux";

// Icons
import { Mail, Send } from "lucide-react";

// Components
import Input from "../../../../../components/UI/Input";
import Button from "../../../../../components/UI/Button";

// Thunks
import { forgotPassword } from "../../../../../features/auth/thunks/forgotPassword";

// Utils
import { validateEmailVerificationForm } from "../../../../../utils/validation/emailVerificationValidation";

// Toast
import { toast } from "react-toastify";

const EmailVerificationStep = ({ handleStepTransition }) => {
  const dispatch = useDispatch();

  const [emailInput, setEmailInput] = useState("");
  const [errors, setErrors] = useState({ email: "" });
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    const { isValid, errors: validationErrors } = validateEmailVerificationForm(
      {
        email: emailInput,
      },
    );

    setErrors(validationErrors);

    if (!isValid) return;

    setIsLoading(true);

    try {
      await dispatch(forgotPassword(emailInput)).unwrap();
      handleStepTransition(1);
    } catch (error) {
      toast.error(error.message || "Failed to send verification email");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex min-w-0 flex-col gap-5 sm:gap-6">
      {/* Email Input */}
      <div className="w-full min-w-0 border-y border-border py-5 sm:py-6">
        <Input
          id="change-password-email"
          label="Email Address"
          value={emailInput}
          onChange={(e) => {
            setEmailInput(e.target.value);
            if (errors.email) {
              setErrors((prev) => ({ ...prev, email: "" }));
            }
          }}
          placeholder="Enter your email address"
          error={Boolean(errors.email)}
          helperText={errors.email}
          startIcon={<Mail />}
          autoComplete="email"
          inputMode="email"
        />
      </div>

      {/* Actions */}
      <div className="flex w-full flex-col-reverse gap-2.5 sm:flex-row sm:justify-end sm:gap-3">
        <Button
          type="button"
          variant="outlined"
          onClick={() => handleStepTransition(-1)}
          disabled={isLoading}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          variant="contained"
          startIcon={<Send className="!size-3.5 sm:!size-4" />}
          loading={isLoading}
          disabled={!emailInput || Boolean(errors.email)}
        >
          <span className="whitespace-nowrap">Send Verification Code</span>
        </Button>
      </div>
    </form>
  );
};

export default React.memo(EmailVerificationStep);
