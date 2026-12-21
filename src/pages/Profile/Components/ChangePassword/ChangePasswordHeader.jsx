import React from "react";

// Icons
import { LockKeyhole, ArrowRight } from "lucide-react";

// MUI
import Collapse from "@mui/material/Collapse";

// Components
import Button from "../../../../components/UI/Button";

const ChangePasswordHeader = ({ isTransitioning, contentOpen, onStart }) => {
  return (
    <div className="flex flex-col bg-bg-surface p-3 min-[375px]:p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5 lg:gap-6 lg:p-6">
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
      <Collapse
        in={!contentOpen && !isTransitioning}
        timeout={300}
        easing={{
          enter: "cubic-bezier(0.22, 1, 0.36, 1)",
          exit: "cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div className="w-full shrink-0 sm:w-auto mt-3.5 py-0.5 max-sm:mt-4.5">
          <Button
            type="button"
            variant="contained"
            onClick={onStart}
            endIcon={<ArrowRight className="!size-3.5 sm:!size-4" />}
            className="!min-h-9 !w-full sm:!min-h-10 sm:!w-auto"
          >
            Change Password
          </Button>
        </div>
      </Collapse>
    </div>
  );
};

export default React.memo(ChangePasswordHeader);
