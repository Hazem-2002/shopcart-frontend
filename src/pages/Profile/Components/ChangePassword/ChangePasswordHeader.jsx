import React from "react";

// Icons
import { LockKeyhole, ArrowRight } from "lucide-react";

// Components
import Button from "../../../../components/UI/Button";

const ChangePasswordHeader = ({ isTransitioning, contentOpen, onStart }) => {
  return (
    <div className="flex flex-col gap-4 bg-bg-surface p-3 min-[375px]:p-4 min-[480px]:gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5 lg:gap-6 lg:p-6">
      {/* Header Content */}
      <div className="flex min-w-0 items-center gap-2.5 min-[375px]:gap-3 min-[480px]:gap-3.5 sm:gap-4">
        {/* Icon */}
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary min-[375px]:size-10 min-[480px]:size-11 sm:size-12">
          <LockKeyhole
            className="size-[17px] min-[375px]:size-[19px] min-[480px]:size-5 sm:size-[22px]"
            strokeWidth={1.8}
          />
        </div>

        {/* Title & Description */}
        <div className="min-w-0 flex-1">
          <h2 className="text-[13px] font-bold leading-tight tracking-tight text-text-primary min-[375px]:text-sm min-[480px]:text-[15px] sm:text-base">
            Change Password
          </h2>

          <p className="mt-1 text-[10px] leading-[1.6] text-text-secondary min-[375px]:text-[11px] min-[480px]:text-xs sm:mt-1.5">
            Update your password to keep your account safe and secure.
          </p>
        </div>
      </div>

      {/* Action */}
      {!contentOpen && !isTransitioning && (
        <div className="w-full shrink-0 sm:w-auto">
          <Button
            type="button"
            variant="contained"
            onClick={onStart}
            endIcon={<ArrowRight className="!size-3.5 sm:!size-4" />}
            className="!min-h-9 !w-full !rounded-lg !px-3 !text-[11px] min-[375px]:!text-xs sm:!min-h-10 sm:!w-auto sm:!min-w-36 sm:!px-4 sm:!text-[12px] lg:!px-5 lg:!text-[13px]"
          >
            Change Password
          </Button>
        </div>
      )}
    </div>
  );
};

export default React.memo(ChangePasswordHeader);
