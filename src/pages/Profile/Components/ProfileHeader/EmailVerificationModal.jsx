import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

// Icons
import { X, RefreshCw, CheckCircle2, Mail } from "lucide-react";

// MUI
import { Dialog, DialogContent, IconButton } from "@mui/material";

// Components
import OTPField from "../../../../components/UI/OTPField";
import Button from "../../../../components/UI/Button";

// Thunks
import { verifyEmail } from "../../../../features/auth/thunks/verifyEmail";
import { sendVerificationEmail } from "../../../../features/auth/thunks/sendVerificationEmail";

// Toast
import { toast } from "react-toastify";

const EmailVerificationModal = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [timeLeft, setTimeLeft] = useState(30);
  const { isLoading } = useSelector((state) => state.auth);

  // Countdown
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  // Resend OTP
  const handleResend = async () => {
    if (timeLeft > 0) return;

    setOtp(Array(6).fill(""));
    setTimeLeft(30);

    try {
      await dispatch(sendVerificationEmail()).unwrap();
    } catch (error) {
      setOtp(Array(6).fill(""));
      console.error("Resend verification email failed:", error);
      toast.error(error.message || "Failed to resend verification email");
    }
  };

  // Verify Email
  const handleVerify = async (e) => {
    e.preventDefault();

    if (otp.some((digit) => !digit)) return;

    try {
      await dispatch(verifyEmail(otp.join(""))).unwrap();
      toast.success("Email verified successfully!");
      onClose?.();
    } catch (error) {
      setTimeLeft(0);
      console.error("Email verification failed:", error);
      toast.error(error.message || "Email verification failed");
    } finally {
      setOtp(Array(6).fill(""));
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

        {/* Email Verification */}
        <div>
          {/* Heading */}
          <div className="mb-5 text-center min-[375px]:mb-6 sm:mb-7">
            {/* Icon */}
            <div className="mb-2.5 flex justify-center min-[375px]:mb-3 sm:mb-4">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary/8 text-primary min-[375px]:size-10 min-[375px]:rounded-xl sm:size-12 sm:rounded-2xl">
                <Mail
                  className="size-[18px] min-[375px]:size-5 sm:size-6"
                  strokeWidth={1.7}
                />
              </div>
            </div>

            <h1 className="mb-1.5 text-lg font-bold capitalize leading-tight tracking-tight text-text-primary min-[375px]:text-xl sm:mb-2 sm:text-2xl">
              Verify Your Email
            </h1>

            <p className="mx-auto max-w-[330px] text-[11px] leading-[18px] text-secondary min-[375px]:text-xs min-[375px]:leading-5 sm:text-sm sm:leading-6">
              We've sent a 6-digit verification code to your email. Enter the
              code below to activate your account.
            </p>
          </div>

          <form onSubmit={handleVerify}>
            {/* OTP */}
            <div className="mb-5 min-[375px]:mb-6 sm:mb-7">
              <OTPField otp={otp} setOtp={setOtp} />
            </div>

            {/* Resend */}
            <div className="mb-5 flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-[10px] min-[375px]:mb-6 min-[375px]:gap-x-1.5 min-[375px]:text-xs sm:mb-7 sm:text-sm">
              <span className="text-secondary">Didn't receive the code?</span>

              {timeLeft > 0 ? (
                <span className="font-semibold tabular-nums text-primary">
                  Resend in 00:{String(timeLeft).padStart(2, "0")}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  className="inline-flex cursor-pointer items-center gap-1 font-semibold text-primary transition-colors hover:text-primary-hover"
                >
                  <RefreshCw className="size-3 min-[375px]:size-3.5" />
                  Resend code
                </button>
              )}
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={otp.some((digit) => !digit)}
              loading={isLoading}
              className="!min-h-9 !w-full !text-xs min-[375px]:!min-h-10 min-[375px]:!text-sm sm:!min-h-11"
            >
              Verify Email
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-5 flex items-center justify-center gap-1.5 border-t border-border pt-3.5 min-[375px]:mt-6 min-[375px]:pt-4 sm:mt-7 sm:gap-2 sm:pt-5">
            <CheckCircle2 className="size-3 shrink-0 text-primary min-[375px]:size-3.5 sm:size-4" />

            <span className="text-center text-[10px] leading-[18px] text-secondary min-[375px]:leading-5 sm:text-xs">
              Your account security is our priority.
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default React.memo(EmailVerificationModal);
