import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

// Components
import { IconButton, CircularProgress, Drawer, Avatar } from "@mui/material";
import Logo from "./logo";
import Button from "../../../components/UI/Button";

// Thunks
import { setTheme } from "../../../features/theme/themeSlice";
import { logout } from "../../../features/auth/thunks/logout";

// Icons
import {
  X,
  House,
  PanelsTopLeft,
  Shapes,
  Tags,
  Package,
  LifeBuoy,
  MessageCircleMore,
  Phone,
  Mail,
  CircleHelp,
  ArrowRight,
  Sun,
  Moon,
  LogOut,
} from "lucide-react";

// toast
import { toast } from "react-toastify";

const MenuDrawer = ({ open, toggleDrawer }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const categories = useSelector((store) => store.categories.categories);
  const { isAuthenticated, user, isLoading } = useSelector(
    (store) => store.auth,
  );
  const { mode } = useSelector((store) => store.theme);

  const navigationLinks = [
    { name: "Home", href: "/", icon: <House /> },
    { name: "Shop", href: "/shop", icon: <PanelsTopLeft /> },
    { name: "Categories", href: "/categories", icon: <Shapes /> },
    { name: "Brands", href: "/brands", icon: <Tags /> },
    { name: "Orders", href: "/orders", icon: <Package /> },
  ];

  const supportLinks = [
    { name: "Contact Us", href: "/contact", icon: <MessageCircleMore /> },
    { name: "Contact Methods", href: "/contact#methods", icon: <Phone /> },
    { name: "Send a Message", href: "/contact#form", icon: <Mail /> },
    { name: "Help Support", href: "/contact#help", icon: <LifeBuoy /> },
    { name: "FAQs", href: "/contact#faq", icon: <CircleHelp /> },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    toggleDrawer();
  };

  const renderLinks = (links) =>
    links.map((link) => (
      <li key={link.name} className="w-full">
        <NavLink
          to={link.href}
          onClick={toggleDrawer}
          className={({ isActive }) => {
            const isHashActive = link.href.includes("#")
              ? location.hash === `#${link.href.split("#")[1]}`
              : !location.hash;

            const active = isActive && isHashActive;

            return `group relative flex w-full min-w-0 items-center gap-2.5 rounded-xl px-3 py-3 text-sm font-semibold transition duration-200 ${
              active
                ? "bg-primary/7 dark:bg-primary/25 text-primary dark:text-text-primary shadow"
                : "text-text-primary hover:bg-primary/4 hover:text-primary"
            }`;
          }}
        >
          {({ isActive }) => {
            const isHashActive = link.href.includes("#")
              ? location.hash === `#${link.href.split("#")[1]}`
              : !location.hash;

            const active = isActive && isHashActive;

            return (
              <>
                <span
                  className={`flex shrink-0 items-center justify-center transition-transform duration-200 ${
                    active
                      ? "text-primary dark:text-text-primary"
                      : "group-hover:scale-110 will-change-transform"
                  }`}
                >
                  {React.cloneElement(link.icon, {
                    className: "size-4",
                    strokeWidth: 1.8,
                  })}
                </span>

                <span className="min-w-0 flex-1 truncate">{link.name}</span>
              </>
            );
          }}
        </NavLink>
      </li>
    ));

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={toggleDrawer}
      slotProps={{
        paper: {
          className:
            "!h-[100dvh] !bg-bg-main min-w-[70vw] sm:min-w-[60vw] md:min-w-[50vw] max-xs:w-[100vw] max-w-[100vw] !overflow-hidden",
        },
      }}
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-border p-4 gap-8">
          <Logo />

          <IconButton aria-label="Close menu" onClick={toggleDrawer}>
            <X strokeWidth={1.8} className="text-secondary size-5" />
          </IconButton>
        </header>

        {/* Content */}
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden overscroll-none">
          {/* Authentication */}
          {!isAuthenticated && (
            <div className="flex shrink-0 flex-col gap-4 m-4 mb-0 rounded-2xl border border-primary/10 bg-primary/[0.03] p-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-bold text-text-primary">
                  Welcome to ShopCart!
                </h3>

                <p className="text-xs text-text-secondary">
                  Join us for a better shopping experience.
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                <Button
                  value="Create Account"
                  className="!h-10 !w-full !rounded-xl !capitalize !font-semibold"
                  onClick={() => handleNavigate("/register")}
                />

                <Button
                  value="Sign In"
                  variant="outlined"
                  className="!h-10 !w-full !rounded-xl !capitalize !font-semibold"
                  onClick={() => handleNavigate("/login")}
                />
              </div>

              <p className="text-center text-[11px] leading-relaxed text-text-secondary">
                Sign in to track your orders, manage your wishlist, and enjoy a
                personalized shopping experience.
              </p>
            </div>
          )}

          {/* Scrollable Content */}
          <div className="min-h-0 flex-1 p-4 overflow-y-auto">
            <nav className="flex w-full flex-col gap-7">
              {/* Navigation */}
              <section className="w-full">
                <h2 className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-text-secondary">
                  Navigation
                </h2>

                <ul className="flex w-full flex-col gap-1">
                  {renderLinks(navigationLinks)}
                </ul>
              </section>

              {/* Support */}
              <section className="w-full">
                <h2 className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-text-secondary">
                  Support
                </h2>

                <ul className="flex w-full flex-col gap-1">
                  {renderLinks(supportLinks)}
                </ul>
              </section>
            </nav>

            {/* Categories */}
            <section className="mt-7 space-y-4">
              <h2 className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-text-secondary">
                Quick Categories
              </h2>

              {categories.length === 0 ? (
                <p className="px-3 text-sm text-text-muted">
                  No categories available.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {categories.slice(0, 5).map((category) => (
                    <Button
                      key={category._id}
                      component={Link}
                      to={`/categories/${category.slug}`}
                      onClick={toggleDrawer}
                      variant="outlined"
                      size="auto"
                    >
                      {category.name}
                    </Button>
                  ))}

                  {categories.length > 1 && (
                    <Button
                      component={Link}
                      to="/categories"
                      onClick={toggleDrawer}
                      variant="outlined"
                      size="auto"
                      active={true}
                      endIcon={<ArrowRight size={14} />}
                    >
                      View All
                    </Button>
                  )}
                </div>
              )}
            </section>

            {/* Appearance */}
            <section className="mt-7 border-t border-border pt-5">
              <h2 className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-text-secondary">
                Appearance
              </h2>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-bg-card px-3 py-2.5 sm:py-3">
                {/* Label */}
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3 text-sm text-secondary">
                  {mode === "dark" ? (
                    <Moon size={17} strokeWidth={1.8} className="shrink-0" />
                  ) : (
                    <Sun size={17} strokeWidth={1.8} className="shrink-0" />
                  )}

                  <span className="truncate font-medium text-text-primary">
                    Appearance
                  </span>
                </div>

                {/* Theme Options */}
                <div className="flex shrink-0 items-center gap-1 rounded-lg bg-bg-muted p-1">
                  <button
                    type="button"
                    onClick={() => dispatch(setTheme("light"))}
                    aria-label="Light mode"
                    aria-pressed={mode === "light"}
                    className={`flex size-8 cursor-pointer items-center justify-center rounded-md transition-all duration-200 ${
                      mode === "light"
                        ? "bg-bg-surface text-primary shadow-sm"
                        : "text-secondary hover:text-text-primary"
                    }`}
                  >
                    <Sun size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => dispatch(setTheme("dark"))}
                    aria-label="Dark mode"
                    aria-pressed={mode === "dark"}
                    className={`flex size-8 cursor-pointer items-center justify-center rounded-md transition-all duration-200 ${
                      mode === "dark"
                        ? "bg-bg-surface text-primary shadow-sm"
                        : "text-secondary hover:text-text-primary"
                    }`}
                  >
                    <Moon size={15} />
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        {isAuthenticated && (
          <footer className="shrink-0 border-t border-border p-2.5 min-[360px]:p-3 min-[375px]:p-3.5 sm:p-4">
            <div className="flex min-w-0 items-center gap-1.5 min-[360px]:gap-2 sm:gap-3">
              {/* User Info */}
              <Link
                to="/profile"
                onClick={toggleDrawer}
                className="flex min-w-0 flex-1 items-center gap-2 min-[375px]:gap-2.5"
              >
                {/* Avatar */}
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary min-[360px]:size-9 sm:size-10">
                  <Avatar
                    src={user?.image?.image_url}
                    alt={user?.name || "User"}
                    className="!size-full !bg-primary/10 !text-[11px] !font-semibold !uppercase !text-primary min-[360px]:!text-xs sm:!text-sm"
                  >
                    {user?.name?.slice(0, 2)?.toUpperCase() || "U"}
                  </Avatar>
                </div>

                {/* User Details */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold text-text-primary min-[360px]:text-xs sm:text-sm">
                    {user?.name}
                  </p>

                  <p className="truncate text-[10px] text-secondary min-[360px]:text-[11px] sm:text-xs">
                    {user?.email}
                  </p>
                </div>
              </Link>

              {/* Logout */}
              <Button
                type="button"
                variant="outlined"
                startIcon={
                  isLoading ? (
                    <CircularProgress className="!size-2.5 !text-danger/60 min-[360px]:!size-3 sm:!size-3.5" />
                  ) : (
                    <LogOut
                      className="!size-3.5 min-[360px]:!size-4 sm:!size-[17px]"
                      strokeWidth={1.8}
                    />
                  )
                }
                onClick={async () => {
                  await dispatch(logout()).unwrap();
                  toggleDrawer();
                  toast.dismiss();
                  toast.clearWaitingQueue();
                  toast.success("Logged out successfully!");
                }}
                disabled={isLoading}
                className="!h-8 !min-w-0 !shrink-0 !rounded-lg !border-transparent !bg-transparent !text-[10px] !font-semibold !text-danger/60 hover:!bg-transparent hover:!border-transparent hover:!text-danger/60 disabled:!opacity-85 disabled:!bg-transparent disabled:!border-transparent disabled:!text-danger/60 min-[360px]:!h-9 min-[360px]:!text-[11px] sm:!h-10 sm:!min-w-36 sm:!text-xs lg:!text-[13px]"
              >
                <span className="whitespace-nowrap">
                  {isLoading ? "Logging out" : "Logout"}
                </span>
              </Button>
            </div>
          </footer>
        )}
      </div>
    </Drawer>
  );
};

export default React.memo(MenuDrawer);
