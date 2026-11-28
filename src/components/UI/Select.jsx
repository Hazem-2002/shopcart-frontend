import React from "react";
import { Select, MenuItem } from "@mui/material";

const CustomSelect = ({
  name,
  id = name,
  label,
  value = "",
  onChange,
  options = [],
  placeholder,
  error = false,
  disabled = false,
  required = false,
  helperText,
  className = "",
  labelClassName = "",
  helperTextClassName = "",
  ...props
}) => {
  return (
    <div className="flex w-full min-w-45 flex-col gap-1.5 sm:gap-2">
      {/* Label */}
      {label && (
        <label
          htmlFor={id}
          className={`
            block max-w-full break-words
            text-[11px] font-medium text-text-primary/80
            min-[400px]:text-xs sm:text-sm
            ${labelClassName}
          `}
        >
          {label}
          {required && <span className="ml-1 text-danger">*</span>}
        </label>
      )}

      {/* Select */}
      <Select
        name={name}
        id={id}
        value={value}
        onChange={onChange}
        displayEmpty
        disabled={disabled}
        error={error}
        renderValue={(selected) => {
          if (selected === "") {
            return <span className="text-text-placeholder">{placeholder}</span>;
          }

          return (
            options.find((option) => option.value === selected)?.label ??
            selected
          );
        }}
        MenuProps={{
          disableScrollLock: true,
          slotProps: {
            paper: {
              className: `
                !bg-bg-surface
                !text-text-primary
                !max-h-56 sm:!max-h-64
                !overflow-hidden
              `,
            },
            list: {
              className: `
                !max-h-56 sm:!max-h-64
                !overflow-y-auto
                !overflow-x-hidden
                !overscroll-contain
                !p-1
                custom-scrollbar
              `,
            },
          },
        }}
        className={`
          !box-border !flex !w-full !min-w-0
          !h-9 sm:!h-10

          !rounded-md
          !border !border-border
          !bg-primary/2 dark:!bg-primary/4

          !px-2.5 min-[400px]:!px-3
          !py-0

          !text-xs !leading-5
          !text-text-primary

          !transition-all !duration-200

          [&_.MuiSelect-select]:!box-border
          [&_.MuiSelect-select]:!flex
          [&_.MuiSelect-select]:!items-center
          [&_.MuiSelect-select]:!h-full
          [&_.MuiSelect-select]:!min-w-0
          [&_.MuiSelect-select]:!overflow-hidden
          [&_.MuiSelect-select]:!text-ellipsis
          [&_.MuiSelect-select]:!whitespace-nowrap
          [&_.MuiSelect-select]:!p-0
          [&_.MuiSelect-select]:!pr-6
          [&_.MuiSelect-select]:!text-xs
          [&_.MuiSelect-select]:!leading-5

          [&_.MuiSelect-icon]:!right-2
          [&_.MuiSelect-icon]:!text-text-secondary
          [&_.MuiOutlinedInput-notchedOutline]:!border-0

          min-[400px]:[&_.MuiSelect-select]:!text-[13px]

          sm:!text-sm
          sm:[&_.MuiSelect-select]:!text-sm

          focus-within:!ring-2

          ${
            error
              ? "!border-danger !ring-2 !ring-danger/20"
              : "focus-within:!ring-primary/30 dark:focus-within:!ring-primary/70"
          }

          ${className}
        `}
        {...props}
      >
        {options.map((option) => (
          <MenuItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
            className={`
              !min-h-9 sm:!min-h-10
              !px-3
              !text-xs sm:!text-sm
              !bg-bg-surface
              !text-text-primary
              !transition-colors

              ${
                value === option.value
                  ? "!bg-primary !text-white"
                  : "hover:!bg-primary-light"
              }
            `}
          >
            {option.label}
          </MenuItem>
        ))}
      </Select>

      {/* Helper Text */}
      {helperText && (
        <p
          className={`
            max-w-full break-words
            text-[10px] leading-relaxed
            min-[400px]:text-[11px] sm:text-xs
            ${error ? "text-danger" : "text-text-secondary"}
            ${helperTextClassName}
          `}
        >
          {helperText}
        </p>
      )}
    </div>
  );
};

export default React.memo(CustomSelect);
