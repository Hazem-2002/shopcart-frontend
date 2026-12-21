import React from "react";

// Icons
import { LockKeyhole, ArrowRight } from "lucide-react";

// Components
import Button from "../../../../components/UI/Button";

const ChangePasswordHeader = ({ isTransitioning, contentOpen, onStart }) => {
  return (
    <div className="relative flex flex-col gap-3 bg-bg-surface p-3 min-[375px]:gap-4 min-[375px]:p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:p-5 lg:gap-8 lg:p-6">
      {/* Title & Description */}
      <div className="flex min-w-0 flex-1 items-start gap-2 sm:gap-3 lg:gap-3.5">
        {/* Icon */}
        <div className="relative mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary min-[375px]:size-10 sm:mt-0 sm:size-11 lg:size-12">
          <LockKeyhole
            size={17}
            strokeWidth={1.8}
            className="min-[375px]:size-[18px] sm:size-5 lg:size-[22px]"
          />
        </div>

        {/* Text */}
        <div className="min-w-0 flex-1">
          <h2 className="text-xs font-bold leading-5 tracking-tight text-text-primary min-[375px]:text-[13px] sm:text-sm lg:text-[15px]">
            Change Password
          </h2>

          <p className="mt-1 text-[10px] leading-relaxed text-text-secondary min-[375px]:text-[11px] sm:mt-1.5 sm:text-xs sm:leading-5">
            Update your password to keep your account safe and secure.
          </p>
        </div>
      </div>

      {/* Change Password Button */}
      {!contentOpen && !isTransitioning && (
        <Button
          variant="contained"
          endIcon={
            <ArrowRight
              size={14}
              strokeWidth={2.2}
              className="shrink-0 min-[375px]:size-[15px] sm:size-4 lg:size-[17px]"
            />
          }
          onClick={onStart}
        >
          Change Password
        </Button>
      )}
    </div>
  );
};

export default React.memo(ChangePasswordHeader);
