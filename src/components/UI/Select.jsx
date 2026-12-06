import React, { useState, useMemo, useEffect } from "react";

import { X } from "lucide-react";

// Components
import { Select, MenuItem } from "@mui/material";
import Input from "./Input";
import IconButton from "./IconButton";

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
  searchable = false,
  searchPlaceholder = "Search...",
  className = "",
  labelClassName = "",
  helperTextClassName = "",
  ...props
}) => {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  // Reset search when dropdown closes
  useEffect(() => {
    if (!open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSearch("");
    }
  }, [open]);

  // Filter options
  const filteredOptions = useMemo(() => {
    if (!searchable || !search.trim()) return options;

    return options.filter((option) =>
      String(option.label).toLowerCase().includes(search.trim().toLowerCase()),
    );
  }, [options, search, searchable]);

  // Handle manual selection
  const handleOptionSelect = (option) => {
    if (option.disabled) return;

    onChange?.({
      target: {
        name,
        value: option.value,
      },
    });

    setOpen(false);
  };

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
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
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
          autoFocus: false,
          slotProps: {
            paper: {
              className: `
                !bg-bg-surface
                !text-text-primary
                !max-h-70 sm:!max-h-78
                !overflow-hidden
                !rounded-lg
              `,
            },
            list: {
              className: `
                !max-h-70 sm:!max-h-78
                !overflow-hidden
                !p-0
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

          !transition-all !duration-50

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
        <div className="relative">
          {/* Search */}
          {searchable && (
            <div
              className="sticky top-0 z-10 border-b border-border bg-bg-surface p-2 overflow-hidden"
              onKeyDown={(event) => event.stopPropagation()}
              onClick={(event) => event.stopPropagation()}
            >
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={searchPlaceholder}
                search
                className="!relative"
                endAdornment={
                  search ? (
                    <IconButton
                      type="button"
                      onClick={() => setSearch("")}
                      className="!m-0 !absolute !right-1 !size-7 !border-none !min-w-0 !shrink-0 !text-secondary transition-colors hover:!bg-transparent hover:!text-secondary/80 sm:!size-8"
                      icon={<X className="size-3.5 sm:size-4" />}
                    />
                  ) : null
                }
              />
            </div>
          )}

          <div className="!overflow-hidden !py-2">
            <div className="relative !max-h-50 sm:!max-h-60 overflow-y-auto overflow-x-hidden overscroll-contain custom-scrollbar">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option) => (
                  <MenuItem
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                    onClick={() => handleOptionSelect(option)}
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
                ))
              ) : (
                <MenuItem
                  disabled
                  className="
                    !min-h-12
                    !justify-center
                    !text-xs
                    !text-text-secondary
                    !bg-bg-surface
                  "
                >
                  No results found
                </MenuItem>
              )}
            </div>
          </div>
        </div>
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
