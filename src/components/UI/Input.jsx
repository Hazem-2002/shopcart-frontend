import React from "react";
import { InputBase, InputAdornment } from "@mui/material";
import { Search } from "lucide-react";
import { twMerge } from "tailwind-merge";

import IconButton from "@mui/material/IconButton";

const Input = ({
  type = "text",
  id,
  label,
  helperText,
  error = false,
  value,
  onChange,
  placeholder,
  search = false,
  searchButton = false,
  startIcon,
  endIcon,
  iconSize = 16,
  className = "",
  labelClassName = "",
  helperTextClassName = "",
  startAdornment,
  endAdornment,
  multiline = false,
  resize = false,
  rows = 3,
  minRows,
  maxRows,
  ...props
}) => {
  const hasStartAdornment = startAdornment || search || startIcon;
  const hasEndAdornment = endAdornment || endIcon || searchButton;

  const iconClassName =
    "size-3.5 shrink-0 text-secondary/55 min-[400px]:!size-[15px] sm:!size-4";

  return (
    <div className="relative flex w-full min-w-0 flex-col gap-1.5 sm:gap-2">
      {/* Label */}
      {label && (
        <label
          htmlFor={id}
          className={twMerge(
            `
              block max-w-full break-words
              text-[11px] font-medium text-text-primary/80
              min-[400px]:text-xs sm:text-sm
            `,
            labelClassName,
          )}
        >
          {label}
        </label>
      )}

      {/* Input */}
      <InputBase
        type={multiline ? undefined : type}
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        error={error}
        multiline={multiline}
        rows={multiline ? rows : undefined}
        minRows={multiline ? minRows : undefined}
        maxRows={multiline ? maxRows : undefined}
        slotProps={{
          input: {
            className: multiline && resize ? "!resize-y" : "",
          },
        }}
        {...props}
        className={twMerge(
          `
            !box-border !flex !w-full !min-w-0
            ${multiline ? "min-h-20 !py-2.5" : "h-9 sm:h-10"}

            !rounded-md
            !border !border-border
            !bg-primary/2 dark:!bg-primary/4

            !px-2.5 min-[400px]:!px-3
            ${multiline ? "" : "!py-0"}

            !text-xs !leading-5 !text-text-primary 

            !transition-all !duration-200

            [&_.MuiInputBase-input]:!box-border
            [&_.MuiInputBase-input]:!h-auto
            [&_.MuiInputBase-input]:!w-full
            [&_.MuiInputBase-input]:!min-w-0
            [&_.MuiInputBase-input]:!p-0
            [&_.MuiInputBase-input]:!text-xs
            [&_.MuiInputBase-input]:!leading-5

            [&_.MuiInputBase-input]:placeholder:!text-[11px]
            [&_.MuiInputBase-input]:placeholder:!text-text-placeholder
            [&_.MuiInputBase-input]:placeholder:!opacity-100
            [&_.MuiInputBase-input]:placeholder:!capitalize

            min-[400px]:[&_.MuiInputBase-input]:!text-[13px]
            min-[400px]:[&_.MuiInputBase-input]:placeholder:!text-xs

            sm:!text-sm
            sm:[&_.MuiInputBase-input]:!text-sm
            sm:[&_.MuiInputBase-input]:placeholder:!text-sm

            focus-within:!ring-2

            ${
              error
                ? "!border-danger !ring-2 !ring-danger/20"
                : "focus-within:!ring-primary/30 dark:focus-within:!ring-primary/70"
            }
          `,
          className,
        )}
        startAdornment={
          hasStartAdornment ? (
            <InputAdornment
              position="start"
              className="
                !mr-1.5 !shrink-0
                min-[400px]:!mr-2
              "
            >
              <span className="flex shrink-0 items-center">
                {startAdornment ||
                  (search ? (
                    <Search
                      size={iconSize}
                      strokeWidth={1.8}
                      className="
                        size-3.5 shrink-0 text-text-secondary
                        min-[400px]:!size-[15px]
                        sm:!size-4
                      "
                    />
                  ) : (
                    React.cloneElement(startIcon, {
                      size: iconSize,
                      className: startIcon.props.className || iconClassName,
                    })
                  ))}
              </span>
            </InputAdornment>
          ) : null
        }
        endAdornment={
          hasEndAdornment ? (
            <InputAdornment
              position="end"
              className="
                !mr-0 !shrink-0
                min-[400px]:!mr-0
              "
            >
              <span className="flex shrink-0 items-center gap-1.5">
                {endAdornment ||
                  (searchButton ? (
                    <>
                      <IconButton
                        type="submit"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={(e) => e.stopPropagation()}
                        aria-label="Search"
                        className="!size-7 !min-w-8 !p-0 !rounded-lg !bg-primary/10 !text-primary hover:!bg-primary hover:!text-white active:!scale-95 !transition-all !duration-200 !flex !items-center !justify-center min-[400px]:!size-8 min-[400px]:!min-w-9"
                      >
                        <Search
                          className="block shrink-0 !size-3.5 min-[400px]:!size-4"
                          strokeWidth={2.2}
                        />
                      </IconButton>
                    </>
                  ) : (
                    React.cloneElement(endIcon, {
                      size: iconSize,
                      className: endIcon.props.className || iconClassName,
                    })
                  ))}
              </span>
            </InputAdornment>
          ) : null
        }
      />

      {/* Helper Text */}
      {helperText && (
        <p
          className={twMerge(
            `
              absolute left-0 top-full z-10 mt-0.5
              max-w-full break-words
              text-[10px] leading-relaxed
              min-[400px]:text-[11px] sm:text-xs
              ${error ? "text-danger" : "text-text-secondary"}
            `,
            helperTextClassName,
          )}
        >
          {helperText}
        </p>
      )}
    </div>
  );
};

export default React.memo(Input);
