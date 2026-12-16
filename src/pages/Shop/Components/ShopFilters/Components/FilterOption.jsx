import React from "react";

// Components
import Checkbox from "../../../../../components/UI/Checkbox";

const FilterOption = ({
  id,
  label,
  count,
  checked = false,
  onChange,
  disabled = false,
}) => {
  return (
    <div className="flex min-w-0 items-center justify-between gap-2">
      <Checkbox
        id={id}
        label={label}
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        disabled={disabled}
        labelClassName="text-xs text-text-secondary transition-colors hover:text-text-primary sm:text-[13px]"
        className="size-3.5 sm:size-4"
      />

      {count !== undefined && (
        <span className="shrink-0 text-[10px] tabular-nums text-text-secondary/70 sm:text-xs">
          {count}
        </span>
      )}
    </div>
  );
};

export default React.memo(FilterOption);
