import React from "react";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { twMerge } from "tailwind-merge";

const CustomButton = ({
  value,
  variant = "contained",
  size = "default",
  active = false,
  startIcon,
  endIcon,
  iconSize = 14,
  loading = false,
  disabled = false,
  fullWidth = false,
  className = "",
  children,
  ...props
}) => {
  const isContained = variant === "contained";
  const isOutlined = variant === "outlined";
  const isAutoSize = size === "auto";

  const renderIcon = (icon) =>
    icon
      ? React.cloneElement(icon, {
          size: iconSize,
          className: `${icon.props.className || ""} shrink-0`,
        })
      : null;

  const containedSize = `
    !h-9
    sm:!h-10
    !rounded-lg
    !px-5
    min-[400px]:!px-3.5
    sm:!px-4
    md:!px-5
    !py-0
    !text-[11px]
    min-[400px]:!text-xs
    sm:!text-sm
  `;

  const outlinedSize = `
  ${
    isAutoSize
      ? "!h-auto"
      : `
    !h-9
    sm:!h-10
  `
  }
  !rounded-full
  !border
  !px-3
  ${isAutoSize ? "!py-1.5 min-[400px]:!py-2" : "!py-0"}
  min-[400px]:!px-4
  !text-[11px]
  min-[400px]:!text-xs
`;

  return (
    <Button
      variant={variant}
      startIcon={
        loading ? (
          <CircularProgress size={iconSize - 1} color="inherit" />
        ) : (
          renderIcon(startIcon)
        )
      }
      endIcon={!loading ? renderIcon(endIcon) : null}
      disabled={disabled}
      fullWidth={fullWidth}
      color="inherit"
      className={twMerge(`
        group !box-border !flex !shrink-0 !items-center !justify-center !m-0

        ${isAutoSize ? outlinedSize : isOutlined ? outlinedSize : containedSize}

        !font-semibold !capitalize !leading-5
        !transition-none !duration-300

        [&_.MuiButton-startIcon]:!mr-1.5
        [&_.MuiButton-endIcon]:!ml-1.5
        [&_.MuiButton-startIcon]:!shrink-0
        [&_.MuiButton-endIcon]:!shrink-0

        ${
          isContained
            ? `
              !bg-gradient-to-tr
              from-primary to-primary-active
              hover:from-primary-active hover:to-primary
              !text-white/95
              disabled:!cursor-not-allowed
              disabled:!opacity-50
              disabled:!shadow-none
              disabled:!scale-100
              disabled:!bg-none
              disabled:!bg-bg-hover
              disabled:!text-text-muted
            `
            : isOutlined
              ? `
                !border

                ${
                  active
                    ? `
                      !border-primary
                      !bg-primary
                      !text-white
                      !shadow-sm
                      hover:!border-primary
                      hover:!bg-primary
                      hover:!text-white
                    `
                    : `
                      !border-border
                      !bg-surface
                      !text-text-secondary
                      hover:!border-primary/30
                      hover:!bg-primary-light
                      hover:!text-primary
                    `
                }

                disabled:!cursor-not-allowed
                disabled:!opacity-50
                disabled:!border-border
                disabled:!bg-transparent
                disabled:!text-text-muted
              `
              : ""
        }

        ${className}
      `)}
      {...props}
    >
      {children ?? value}
    </Button>
  );
};

export default React.memo(CustomButton);
