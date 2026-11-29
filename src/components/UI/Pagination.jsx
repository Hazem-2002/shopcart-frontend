import React from "react";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import useMediaQuery from "@mui/material/useMediaQuery";

const CustomPagination = ({
  count = 1,
  page = 1,
  onChange,
  size = "medium",
  variant = "outlined",
  shape = "rounded",
  disabled = false,
  showFirstButton = false,
  showLastButton = false,
  siblingCount = 0,
  boundaryCount = 1,
  className = "",
  ...paginationProps
}) => {
  const isMobile = useMediaQuery("(max-width: 639px)");
  const isTablet = useMediaQuery("(min-width: 640px) and (max-width: 767px)");

  const responsiveSiblingCount = isMobile ? 0 : isTablet ? 1 : siblingCount;

  // Previous Handler
  const handlePrevious = (event) => {
    event.preventDefault();

    if (disabled || page <= 1) return;

    onChange?.(event, page - 1);
  };

  // Next Handler
  const handleNext = (event) => {
    event.preventDefault();

    if (disabled || page >= count) return;

    onChange?.(event, page + 1);
  };

  return (
    <Pagination
      count={count}
      page={page}
      onChange={onChange}
      size={size}
      variant={variant}
      shape={shape}
      disabled={disabled}
      showFirstButton={showFirstButton}
      showLastButton={showLastButton}
      siblingCount={responsiveSiblingCount}
      boundaryCount={boundaryCount}
      renderItem={(item) => (
        <PaginationItem
          {...item}
          onClick={
            item.type === "previous"
              ? handlePrevious
              : item.type === "next"
                ? handleNext
                : item.onClick
          }
        />
      )}
      className={`
        !flex !items-center !justify-center

        [&_.MuiPaginationItem-root]:!min-w-8
        [&_.MuiPaginationItem-root]:!h-8
        sm:[&_.MuiPaginationItem-root]:!min-w-9
        sm:[&_.MuiPaginationItem-root]:!h-9

        [&_.MuiPaginationItem-root]:!rounded-md
        [&_.MuiPaginationItem-root]:!border
        [&_.MuiPaginationItem-root]:!border-border
        [&_.MuiPaginationItem-root]:!bg-bg-surface
        [&_.MuiPaginationItem-root]:!text-text-secondary
        [&_.MuiPaginationItem-root]:!text-xs
        [&_.MuiPaginationItem-root]:!font-medium
        [&_.MuiPaginationItem-root]:!transition-all
        [&_.MuiPaginationItem-root]:!duration-200

        [&_.MuiPaginationItem-root:hover]:!border-primary/30
        [&_.MuiPaginationItem-root:hover]:!bg-primary-light
        [&_.MuiPaginationItem-root:hover]:!text-primary

        [&_.MuiPaginationItem-root.Mui-selected]:!border-primary
        [&_.MuiPaginationItem-root.Mui-selected]:!bg-primary
        [&_.MuiPaginationItem-root.Mui-selected]:!text-white
        [&_.MuiPaginationItem-root.Mui-selected]:!font-semibold

        [&_.MuiPaginationItem-root.Mui-selected:hover]:!border-primary
        [&_.MuiPaginationItem-root.Mui-selected:hover]:!bg-primary-active
        [&_.MuiPaginationItem-root.Mui-selected:hover]:!text-white

        [&_.MuiPaginationItem-root.Mui-disabled]:!border-border
        [&_.MuiPaginationItem-root.Mui-disabled]:!bg-bg-surface
        [&_.MuiPaginationItem-root.Mui-disabled]:!text-text-muted
        [&_.MuiPaginationItem-root.Mui-disabled]:!opacity-50

        /* Ellipsis */
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!flex
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!items-center
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!justify-center
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!min-w-8
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!h-8
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!m-0
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!p-0
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!border-0
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!bg-transparent
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!shadow-none
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!outline-none
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!text-text-muted
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!text-[18px]
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!leading-none
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!relative
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!cursor-default
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis]:!pointer-events-none

        /* Ellipsis Hover */
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis:hover]:!border-0
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis:hover]:!bg-transparent
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis:hover]:!shadow-none
        [&_.MuiPaginationItem-root.MuiPaginationItem-ellipsis:hover]:!text-text-muted

        ${className}
      `}
      {...paginationProps}
    />
  );
};

export default React.memo(CustomPagination);
