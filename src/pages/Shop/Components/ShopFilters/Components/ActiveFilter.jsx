import React from "react";

// Icons
import { X } from "lucide-react";

const ActiveFilter = ({ label, onRemove }) => {
  return (
    <button
      type="button"
      onClick={onRemove}
      ariaLabel={`Remove ${label} filter`}
      className="inline-flex max-w-full items-center gap-1 lg:gap-2 rounded-full border border-primary/20 bg-primary/5 pl-2 pr-1.5 py-1 lg:pl-3 lg:pr-2 lg:py-1.5 text-[11px] font-medium leading-none text-primary transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 sm:text-xs"
    >
      <span className="min-w-0 truncate leading-normal">{label}</span>

      <X className="size-3 shrink-0 text-primary/60 cursor-pointer transition-colors duration-200 hover:text-primary sm:size-3.5" />
    </button>
  );
};

export default React.memo(ActiveFilter);
