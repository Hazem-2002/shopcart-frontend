import React, { useState } from "react";
import { useDispatch } from "react-redux";

// Icons
import { LogOut } from "lucide-react";

// Components
import Button from "../../../../components/UI/Button";

// utils
import { logout } from "../../../../features/auth/thunks/logout";

// toast
import { toast } from "react-toastify";

const LogoutSection = () => {
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      await dispatch(logout()).unwrap();
    } catch (error) {
      toast.error(error.message || "Failed to logout. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="flex flex-col gap-4 rounded-xl border border-border bg-bg-surface p-3 shadow min-[375px]:gap-4 min-[375px]:p-4 min-[480px]:gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5 lg:gap-6 lg:p-6">
      {/* Header Content */}
      <div className="flex min-w-0 flex-1 items-center gap-2.5 min-[375px]:gap-3 min-[480px]:gap-3.5 sm:gap-4">
        {/* Icon */}
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-danger/10 bg-danger/5 text-danger min-[375px]:size-10 min-[480px]:size-11 sm:size-12">
          <LogOut
            className="size-[17px] min-[375px]:size-[19px] min-[480px]:size-5 sm:size-[22px]"
            strokeWidth={1.8}
          />
        </div>

        {/* Title & Description */}
        <div className="min-w-0 flex-1">
          <h2 className="text-[13px] font-bold leading-tight tracking-tight text-text-primary min-[375px]:text-sm min-[480px]:text-[15px] sm:text-base">
            Sign Out
          </h2>

          <p className="mt-1 text-[10px] leading-[1.6] text-text-secondary min-[375px]:text-[11px] min-[480px]:text-xs sm:mt-1.5">
            Sign out of your account securely on this device.
          </p>
        </div>
      </div>

      {/* Logout Button */}
      <div className="w-full shrink-0 sm:w-auto">
        <Button
          type="button"
          variant="outlined"
          onClick={handleLogout}
          startIcon={
            <LogOut className="!size-3.5 min-[375px]:!size-3.5 sm:!size-4" />
          }
          className="!h-9 !w-full !min-w-0 !rounded-lg !border-danger/10 !bg-danger/6 !px-3 !text-[11px] !font-semibold !text-danger/60 hover:!border-danger/15 hover:!bg-danger/8 hover:!text-danger/60 disabled:!border-danger/10 disabled:!bg-danger/6 disabled:!px-3 disabled:!text-danger/60 disabled:!opacity-70 sm:!h-10 sm:!w-auto sm:!min-w-36 sm:!px-4 sm:!text-xs lg:!px-5 lg:!text-[13px] dark:!bg-danger/8 dark:hover:!bg-danger/10 dark:disabled:!bg-danger/8"
          disabled={isLoading}
          loading={isLoading}
        >
          Sign Out
        </Button>
      </div>
    </section>
  );
};

export default React.memo(LogoutSection);
