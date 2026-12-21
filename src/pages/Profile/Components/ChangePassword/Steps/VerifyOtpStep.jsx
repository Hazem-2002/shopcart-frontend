import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";

// Icons
import { RefreshCw, ArrowRight } from "lucide-react";

// Components
import OTPField from "../../../../../components/UI/OTPField";
import Button from "../../../../../components/UI/Button";

// thunks
import { resendResetOTP } from "../../../../../features/auth/thunks/resendResetOTP";
import { verifyResetOTP } from "../../../../../features/auth/thunks/verifyResetOTP";

// toast
import { toast } from "react-toastify";

const VerifyOtpStep = ({ handleStepTransition }) => {
  const dispatch = useDispatch();
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [timeLeft, setTimeLeft] = useState(30);

  const [isLoading, setIsLoading] = useState(false);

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
      await dispatch(resendResetOTP()).unwrap();
    } catch (error) {
      toast.error(error.message || "Failed to resend OTP. Please try again.");
    } finally {
      setOtp(Array(6).fill(""));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);

    try {
      await dispatch(verifyResetOTP(otp.join(""))).unwrap();
      handleStepTransition(1);
    } catch (error) {
      toast.error(error.message || "Failed to verify OTP. Please try again.");
    } finally {
      setOtp(Array(6).fill(""));
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full min-w-0 flex-col gap-6 sm:gap-7"
    >
      {/* OTP Section */}
      <div className="flex w-full min-w-0 flex-col items-center py-5 sm:py-6 border-y border-border">
        {/* Label */}
        <label
          htmlFor="verification-code"
          className="mb-4 text-xs font-semibold tracking-tight text-text-primary min-[375px]:text-[13px] sm:mb-5 sm:text-sm"
        >
          Verification Code
        </label>

        {/* OTP Input */}
        <div className="w-full">
          <OTPField otp={otp} setOtp={setOtp} />
        </div>

        {/* Resend Code */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[11px] min-[375px]:text-xs sm:mt-5 sm:text-sm">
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
              <RefreshCw className="size-3 sm:size-3.5" />
              Resend code
            </button>
          )}
        </div>
      </div>

      {/* Actions */}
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
          disabled={otp.some((digit) => !digit)}
          endIcon={<ArrowRight className="!size-3.5 sm:!size-4" />}
          loading={isLoading}
        >
          <span className="whitespace-nowrap">Verify Code</span>
        </Button>
      </div>
    </form>
  );
};

export default React.memo(VerifyOtpStep);
