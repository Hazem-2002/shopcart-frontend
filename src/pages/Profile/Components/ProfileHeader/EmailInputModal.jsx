import React, { useState } from "react";

// MUI
import { Dialog, DialogContent, IconButton } from "@mui/material";

// Icons
import { X, Mail, ShieldCheck } from "lucide-react";

// Components
import Input from "../../../../components/UI/Input";
import Button from "../../../../components/UI/Button";

// utils
import { validateEmailVerificationForm } from "../../../../utils/validation/emailVerificationValidation";

const EmailVerificationModal = ({
  open,
  onClose,
  sendEmailVerificationCodeHandler,
}) => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { isValid, errors } = validateEmailVerificationForm({ email });

    setEmailError(errors.email);

    if (!isValid) return;

    setIsLoading(true);

    try {
      await sendEmailVerificationCodeHandler(email);
      setEmail("");
    } catch (error) {
      setEmailError(
        error.message || "Failed to send verification instructions",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      disableScrollLock={false}
      slotProps={{
        paper: {
          className:
            "!m-3 !w-[calc(100%-24px)] !max-w-[430px] !overflow-hidden !rounded-xl !border !border-border !bg-bg-surface !shadow sm:!m-4 sm:!w-full sm:!rounded-2xl",
        },
        backdrop: { className: "!bg-black/35 dark:!bg-black/15" },
      }}
    >
      <DialogContent className="!relative !p-3.5 min-[360px]:!p-4 min-[375px]:!p-5 sm:!p-7">
        {/* Close Button */}
        <IconButton
          onClick={onClose}
          aria-label="Close"
          className="!absolute !right-1.5 !top-1.5 !size-7 !p-1 !text-text-secondary/80 hover:!bg-transparent hover:!text-text-secondary min-[360px]:!right-2 min-[360px]:!top-2 min-[375px]:!right-3 min-[375px]:!top-3 min-[375px]:!size-8 sm:!size-9"
        >
          <X className="!size-3.5 min-[375px]:!size-4 sm:!size-[18px]" />
        </IconButton>

        {/* Email Verification Card */}
        <div>
          {/* Heading */}
          <div className="mb-5 text-center min-[375px]:mb-6 sm:mb-7">
            {/* Icon */}
            <div className="mb-2.5 flex justify-center min-[375px]:mb-3 sm:mb-4">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary/8 text-primary min-[375px]:size-10 min-[375px]:rounded-xl sm:size-12 sm:rounded-2xl">
                <ShieldCheck
                  className="size-[18px] min-[375px]:size-5 sm:size-6"
                  strokeWidth={1.7}
                />
              </div>
            </div>

            <h1 className="mb-1.5 text-lg font-bold capitalize leading-tight tracking-tight text-text-primary min-[375px]:text-xl sm:mb-2 sm:text-2xl">
              Verify Your Email
            </h1>

            <p className="mx-auto max-w-[330px] text-[11px] leading-[18px] text-secondary min-[375px]:text-xs min-[375px]:leading-5 sm:text-sm sm:leading-6">
              Enter your registered email address and we'll send you a
              verification link to confirm your account.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="mb-5 min-[375px]:mb-6 sm:mb-7">
              <Input
                id="email"
                label="Email Address"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
                error={emailError}
                helperText={emailError}
                startIcon={<Mail />}
                iconSize={16}
                required
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={!email.trim()}
              loading={isLoading}
              className="!min-h-9 !w-full !text-xs min-[375px]:!min-h-10 min-[375px]:!text-sm sm:!min-h-11"
            >
              Send Verification Code
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default React.memo(EmailVerificationModal);
