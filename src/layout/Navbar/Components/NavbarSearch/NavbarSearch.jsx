import React, { useState, useEffect } from "react";
import axios from "../../../../api/axios";

// Icons
import { Search, X } from "lucide-react";

// MUI
import { IconButton, Popover, CircularProgress } from "@mui/material";

// Components
import Input from "../../../../components/UI/Input";
import NavbarSearchItem from "./Components/NavbarSearchItem";

const NavbarSearch = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  const isOpen = Boolean(anchorEl);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setSearch("");
    setResults([]);
  };

  const handleSearch = async (query, signal) => {
    setLoading(true);

    try {
      const {
        data: { products },
      } = await axios.get(`/products?search=${encodeURIComponent(query)}`, {
        signal,
      });

      setResults(products || []);
    } catch (err) {
      if (err.code !== "ERR_CANCELED") {
        console.log(err.response?.data || err.message);
        setResults([]);
      }
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  };

  // Debounced Search
  useEffect(() => {
    const query = search.trim();

    if (!isOpen || !query) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(() => {
      handleSearch(query, controller.signal);
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const query = search.trim();

    if (!isOpen || !query) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    handleSearch(query, controller.signal);
  };

  return (
    <>
      {/* Search Trigger */}
      <IconButton
        aria-label="Search"
        aria-expanded={isOpen}
        onClick={handleOpen}
      >
        <Search
          strokeWidth={1.8}
          className="!size-4 !text-text-primary xs:!size-5"
        />
      </IconButton>

      {/* Search Popover */}
      <Popover
        open={isOpen}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        slotProps={{
          paper: {
            className:
              "!mt-3 !overflow-hidden !rounded-xl sm:!mt-4 sm:!rounded-2xl !border !border-border/80 !bg-bg-surface will-change-[transform,opacity]",
            sx: {
              width: "min(520px, calc(100vw - 20px))",
            },
          },
        }}
      >
        <div className="p-3 min-[400px]:p-4 sm:p-5">
          {/* Panel Header */}
          <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4">
            <div className="min-w-0">
              <h3 className="text-xs font-bold text-text-primary min-[400px]:text-sm sm:text-base">
                Search Products
              </h3>

              <p className="mt-0.5 text-[10px] text-text-secondary min-[400px]:text-[11px] sm:text-xs">
                Find what you're looking for
              </p>
            </div>

            <IconButton
              onClick={handleClose}
              aria-label="Close search"
              size="small"
              className="!text-text-secondary !self-start"
            >
              <X className="!size-3.5 min-[400px]:!size-4" />
            </IconButton>
          </div>

          {/* Search Input */}
          <form onSubmit={handleSubmit} className="min-w-0">
            <Input
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products, brands..."
              search
              searchButton={search}
              iconSize={16}
            />
          </form>

          {/* Search Results */}
          <div className="mt-2.5 min-[400px]:mt-3">
            {!search.trim() ? (
              <div className="flex flex-col items-center justify-center py-5 text-center sm:py-7">
                <div className="mb-2 flex size-9 items-center justify-center rounded-full bg-primary/8 text-primary min-[400px]:size-10">
                  <Search className="size-4 min-[400px]:size-[18px]" />
                </div>

                <p className="text-[11px] font-medium text-text-primary min-[400px]:text-xs">
                  Start your search
                </p>

                <p className="mt-1 text-[10px] text-text-secondary min-[400px]:text-[11px]">
                  Search by product name or brand.
                </p>
              </div>
            ) : loading ? (
              <div className="flex flex-col items-center justify-center gap-2.5 py-6 min-[400px]:py-7 sm:gap-3 sm:py-8">
                <CircularProgress
                  size={20}
                  thickness={4}
                  className="!text-primary min-[400px]:![&_.MuiCircularProgress-svg]:size-[22px] sm:![&_.MuiCircularProgress-svg]:size-6"
                />

                <p className="text-[10px] font-medium text-text-secondary min-[400px]:text-[11px] sm:text-xs">
                  Searching products...
                </p>
              </div>
            ) : results.length > 0 ? (
              <div className="max-h-[min(360px,50vh)] space-y-2 overflow-y-auto overscroll-contain pr-2">
                {results.map((product, index) => (
                  <React.Fragment key={product._id}>
                    {index > 0 && <div className="mx-3 h-px bg-border/60" />}

                    <NavbarSearchItem
                      product={product}
                      handleClose={handleClose}
                    />
                  </React.Fragment>
                ))}
              </div>
            ) : (
              <p className="py-5 text-center text-[11px] text-text-secondary min-[400px]:text-xs sm:py-6">
                No products found.
              </p>
            )}
          </div>
        </div>
      </Popover>
    </>
  );
};

export default React.memo(NavbarSearch);
