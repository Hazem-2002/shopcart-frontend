import React from "react";

// Icons
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Fingerprint,
  Mail,
  Phone,
} from "lucide-react";

const UserInformation = ({ user, openEmailInputModalHandler }) => {
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "—";

  return (
    <div className="min-w-0">
      {/* Name */}
      <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 min-[375px]:gap-x-2 min-[375px]:gap-y-1.5 sm:gap-x-2.5">
        <h1 className="min-w-0 break-words text-base font-bold leading-tight tracking-tight text-text-primary min-[375px]:text-lg sm:text-xl lg:text-2xl">
          {user?.name || "Your Name"}
        </h1>

        {user?.isEmailVerified && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success/10 px-1.5 py-1 text-[9px] font-semibold text-success min-[375px]:px-2 min-[375px]:text-[10px] sm:text-[11px]">
            <BadgeCheck className="size-3 shrink-0 min-[375px]:size-3.5" />
            Verified
          </span>
        )}
      </div>

      {/* Email */}
      <div className="mt-1.5 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-2 min-[375px]:mt-3.5 min-[375px]:gap-x-2.5 sm:mt-2.5 sm:gap-x-3">
        <div className="flex min-w-0 items-center gap-1.5 text-text-secondary min-[375px]:gap-2">
          <Mail className="size-3.5 shrink-0 min-[375px]:size-4" />

          <span className="min-w-0 break-all text-[11px] leading-relaxed min-[375px]:text-xs sm:text-sm">
            {user?.email || "No email address"}
          </span>
        </div>

        {!user?.isEmailVerified && (
          <button
            type="button"
            onClick={() => openEmailInputModalHandler(true)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-[11px] font-semibold text-primary transition-colors hover:text-primary-hover min-[375px]:text-xs"
          >
            Verify email
            <ArrowUpRight className="size-3 min-[375px]:size-3.5" />
          </button>
        )}
      </div>

      {/* Profile Details */}
      <div className="mt-2.5 overflow-hidden rounded-xl border border-border bg-bg-main/50 dark:bg-bg-main/20 min-[375px]:mt-3.5">
        <div className="grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-3 sm:divide-y-0">
          {/* User ID */}
          <div className="flex min-w-0 items-center gap-1.5 p-2 min-[360px]:gap-2 min-[375px]:p-2.5 sm:gap-2.5 sm:p-3.5">
            <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary min-[375px]:size-8">
              <Fingerprint className="size-3.5 min-[375px]:size-4" />
            </div>

            <div className="min-w-0">
              <p className="text-[9px] font-medium text-text-muted min-[375px]:text-[10px]">
                User ID
              </p>

              <p className="truncate font-mono text-[10px] font-semibold text-text-primary min-[375px]:text-xs">
                {user?._id ? `#${user._id.slice(-8).toUpperCase()}` : "N/A"}
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex min-w-0 items-center gap-1.5 p-2 min-[360px]:gap-2 min-[375px]:p-2.5 sm:gap-2.5 sm:p-3.5">
            <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary min-[375px]:size-8">
              <Phone className="size-3.5 min-[375px]:size-4" />
            </div>

            <div className="min-w-0">
              <p className="text-[9px] font-medium text-text-muted min-[375px]:text-[10px]">
                Phone Number
              </p>

              <p className="truncate text-[10px] font-semibold text-text-primary min-[375px]:text-xs">
                {user?.phone || "Not provided"}
              </p>
            </div>
          </div>

          {/* Member Since */}
          <div className="col-span-2 flex min-w-0 items-center gap-1.5 border-t border-border p-2 min-[360px]:gap-2 min-[375px]:p-2.5 sm:col-span-1 sm:border-t-0 sm:gap-2.5 sm:p-3.5">
            <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary min-[375px]:size-8">
              <CalendarDays className="size-3.5 min-[375px]:size-4" />
            </div>

            <div className="min-w-0">
              <p className="text-[9px] font-medium text-text-muted min-[375px]:text-[10px]">
                Member Since
              </p>

              <p className="truncate text-[10px] font-semibold text-text-primary min-[375px]:text-xs">
                {memberSince || "Recently joined"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(UserInformation);
