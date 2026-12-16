import React, { useState } from "react";

// Icons
import { ChevronDown } from "lucide-react";

// Components
import { Collapse } from "@mui/material";

const FilterSection = ({ title, children, defaultOpen = true }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-md py-3 text-left text-xs font-semibold text-text-primary transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 min-[400px]:py-3.5 min-[400px]:text-[13px] sm:py-4 sm:text-sm"
      >
        <span className="min-w-0 truncate">{title}</span>

        <ChevronDown
          className={`size-3.5 shrink-0 text-text-secondary transition-transform duration-300 min-[400px]:size-4 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <Collapse
        in={isOpen}
        timeout={300}
        unmountOnExit
        easing={{
          enter: "cubic-bezier(0.4, 0, 0.2, 1)",
          exit: "cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div className="space-y-2 pb-3 sm:space-y-2.5 sm:pb-4">{children}</div>
      </Collapse>
    </div>
  );
};

export default React.memo(FilterSection);
