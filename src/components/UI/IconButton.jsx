import React from "react";
import IconButton from "@mui/material/IconButton";
import { twMerge } from "tailwind-merge";

const CustomIconButton = ({
  ariaLabel = "Notifications",
  size = "medium",
  icon,
  iconSize,
  variant = "default",
  active = false,
  onClick,
  children,
  className = "",
  ...buttonProps
}) => {
  return (
    <IconButton
      aria-label={ariaLabel}
      size={size}
      onClick={onClick}
      className={twMerge(
        `
        !box-border
        !flex !shrink-0 !items-center !justify-center

        !size-9 sm:!size-10
        !rounded-md
        !border !p-0

        !transition-all !duration-200

        ${
          !active && variant === "default"
            ? `
              !border-transparent
              !bg-transparent
              !text-text-primary
              hover:!border-border
              hover:!bg-primary-light
              hover:!text-primary
            `
            : !active && variant === "outlined"
              ? `
                !border-border
                !bg-bg-surface
                !text-text-secondary
                hover:!border-primary/30
                hover:!bg-primary-light
                hover:!text-primary
              `
              : ""
        }

        ${
          active
            ? `
              !border-primary
              !bg-primary
              !text-white
            `
            : ""
        }

        disabled:!cursor-not-allowed
        disabled:!opacity-50
        disabled:hover:!border-transparent
        disabled:hover:!bg-transparent
        disabled:hover:!text-text-primary
      `,
        className,
      )}
      {...buttonProps}
    >
      {children ||
        (icon &&
          React.cloneElement(icon, {
            ...(iconSize && { size: iconSize || undefined }),
            className: twMerge(
              "!shrink-0",
              icon.props.className || "",
              !iconSize && "size-4 sm:size-[18px]",
            ),
          }))}
    </IconButton>
  );
};

export default React.memo(CustomIconButton);
