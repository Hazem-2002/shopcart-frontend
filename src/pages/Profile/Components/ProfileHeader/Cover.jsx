import React from "react";

// Icons
import { ShoppingBag } from "lucide-react";

const Cover = () => {
  return (
    <div className="relative isolate flex h-32 items-center justify-center overflow-hidden min-[375px]:h-36 sm:h-44">
      {/* Base Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cover-gradient-start via-cover-gradient-middle to-cover-gradient-end" />

      {/* Ambient Glow */}
      <div className="absolute -left-16 -top-20 size-44 rounded-full bg-primary/25 blur-[65px] min-[375px]:-left-20 min-[375px]:-top-24 min-[375px]:size-52 min-[375px]:blur-[75px] min-[430px]:size-60 sm:-left-20 sm:-top-32 sm:size-72 sm:bg-primary/30 sm:blur-[90px]" />
      <div className="absolute -right-16 -bottom-20 size-44 rounded-full bg-primary/25 blur-[65px] min-[375px]:-right-20 min-[375px]:-bottom-24 min-[375px]:size-52 min-[375px]:blur-[75px] min-[430px]:size-60 sm:-right-20 sm:-bottom-32 sm:size-72 sm:bg-primary/30 sm:blur-[90px]" />
      <div className="absolute left-1/2 top-1/2 size-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[55px] min-[375px]:size-44 min-[375px]:blur-[65px] min-[430px]:size-52 sm:size-64 sm:blur-[80px]" />

      {/* Grid Texture */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] bg-[size:30px_30px] opacity-[0.05] min-[375px]:bg-[size:38px_38px] min-[375px]:opacity-[0.06]" />

      {/* Decorative Rings */}
      {/* Left Rings */}
      <div className="absolute left-[-10%] top-[-55%] aspect-square w-32 rounded-full border border-white/[0.08] min-[375px]:w-36 min-[430px]:w-40 sm:left-[-4rem] sm:top-[-8rem] sm:size-72">
        <div className="absolute inset-[15%] rounded-full border border-white/[0.06]" />
      </div>

      {/* Right Rings */}
      <div className="absolute right-[-10%] bottom-[-65%] aspect-square w-40 rounded-full border border-cover-cyan/[0.09] min-[375px]:w-44 min-[430px]:w-48 sm:right-[-4rem] sm:bottom-[-10rem] sm:size-80">
        <div className="absolute inset-[15%] rounded-full border border-cover-cyan/[0.06]" />
      </div>

      {/* Side Accents */}
      <div className="absolute left-[6%] top-1/2 hidden -translate-y-1/2 items-center gap-2 sm:flex lg:left-[8%]">
        <span className="size-1.5 rounded-full bg-cover-cyan/80" />
        <span className="h-px w-16 bg-gradient-to-r from-cover-cyan/60 to-transparent lg:w-24" />
      </div>

      <div className="absolute right-[6%] top-1/2 hidden -translate-y-1/2 items-center gap-2 sm:flex lg:right-[8%]">
        <span className="h-px w-16 bg-gradient-to-l from-cover-cyan/60 to-transparent lg:w-24" />
        <span className="size-1.5 rounded-full bg-cover-cyan/80" />
      </div>

      {/* Brand */}
      <div className="relative z-10 flex w-full max-w-full flex-col items-center px-3">
        <div className="mb-2 flex items-center gap-2.75 min-[375px]:gap-3 sm:mb-3.75 sm:gap-3.5">
          {/* Logo */}
          <div className="relative flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white shadow-sm backdrop-blur-md min-[375px]:size-10 sm:size-12 sm:rounded-2xl">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/15 to-transparent blur-md sm:rounded-2xl" />

            <ShoppingBag
              className="relative size-[18px] min-[375px]:size-5 sm:size-6"
              strokeWidth={1.8}
            />

            <span className="absolute -right-1 -top-1 size-2.5 rounded-full border-2 border-cover-logo-border bg-accent" />
          </div>

          {/* Brand Name */}
          <h2 className="whitespace-nowrap text-[26px] font-extrabold tracking-tight text-white drop-shadow-lg min-[375px]:text-3xl sm:text-4xl">
            Shop
            <span className="bg-gradient-to-r from-cover-teal to-cover-cyan bg-clip-text text-transparent">
              Cart
            </span>
          </h2>
        </div>

        {/* Tagline */}
        <div className="flex max-w-full items-center justify-center gap-2 min-[375px]:gap-2.5">
          <span className="h-px w-5 shrink-0 bg-gradient-to-r from-transparent to-cover-cyan/70 min-[375px]:w-7" />

          <p className="whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.2em] text-white/70 min-[375px]:text-[9px] min-[375px]:tracking-[0.28em] sm:text-[10px]">
            Everything you love
          </p>

          <span className="h-px w-5 shrink-0 bg-gradient-to-l from-transparent to-cover-cyan/70 min-[375px]:w-7" />
        </div>
      </div>

      {/* Contrast Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/20" />

      {/* Bottom Highlight */}
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-accent/80 to-transparent" />
      <div className="absolute inset-x-[25%] bottom-0 h-3 bg-accent/15 blur-xl" />
    </div>
  );
};

export default React.memo(Cover);
