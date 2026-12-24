import React from "react";

// Icons
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Headphones,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

// Components
import Button from "../../../components/UI/Button";

const ContactHero = () => {
  return (
    <section className="relative isolate mb-3 flex min-h-[calc(100svh-64px)] flex-col justify-center overflow-hidden border-b border-border/60 bg-bg-surface lg:h-[calc(100svh-72px)]">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08] dark:opacity-[0.2] [background-image:radial-gradient(var(--primary)_1px,transparent_1px)] [background-size:22px_22px]" />
      </div>

      {/* Main Content */}
      <div className="section-container grid items-center max-[375px]:gap-14 max-[375px]:pb-14 gap-8 py-8 sm:gap-10 sm:py-10 md:grid-cols-[1fr_0.95fr] md:gap-6 lg:gap-10 lg:py-8 xl:gap-14">
        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-[540px] text-center md:mx-0 md:text-left">
          {/* Eyebrow */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/[0.06] px-3 py-1.5 sm:mb-5">
            <span className="relative flex size-1.5 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-40" />
              <span className="relative inline-flex size-full rounded-full bg-primary" />
            </span>

            <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-primary min-[400px]:text-[10px] sm:text-[11px]">
              We're always happy to help
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-[1.75rem] font-black leading-[1.15] tracking-[-0.04em] text-text-primary/88 min-[375px]:text-[1.9rem] min-[400px]:text-[2rem] sm:text-[2.3rem] sm:leading-[1.12] md:text-[2.4rem] lg:text-[2.7rem] xl:text-[3.1rem]">
            Let's make
            <br />
            things{" "}
            <span className="relative inline-block text-primary">
              happen.
              <svg
                viewBox="0 0 260 16"
                fill="none"
                className="absolute -bottom-1 left-0 -z-1 w-full text-accent opacity-40"
                aria-hidden="true"
              >
                <path
                  d="M3 11.5C66 2.5 188 1 257 8"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-[460px] text-[12px] leading-[1.8] text-text-secondary min-[400px]:text-[13px] sm:mt-5 sm:text-[14px] sm:leading-7 md:mx-0 lg:text-[15px]">
            Whether you have a question about an order, need a little help, or
            just want to share your thoughts — we're only a message away.
          </p>

          {/* Actions */}
          <div className="mt-5 flex items-center max-md:justify-center gap-3.5 sm:mt-6 sm:gap-4.5">
            <Button
              variant="contained"
              endIcon={
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:size-4" />
              }
            >
              Get in touch
            </Button>

            <Button
              variant="outlined"
              startIcon={
                <Mail className="size-3.5 min-[400px]:size-[15px] sm:size-4" />
              }
              className="!shadow"
            >
              Email us
            </Button>
          </div>

          {/* Trust Notes */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 min-[400px]:gap-x-4 sm:mt-7 sm:gap-x-5 md:justify-start">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-text-secondary min-[400px]:text-[11px] sm:text-xs">
              <ShieldCheck
                className="size-3 shrink-0 text-primary min-[400px]:size-3.5 sm:size-4"
                strokeWidth={2}
              />
              Friendly support
            </span>

            <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-text-secondary min-[400px]:text-[11px] sm:text-xs">
              <Zap
                className="size-3 shrink-0 text-primary min-[400px]:size-3.5 sm:size-4"
                strokeWidth={2}
              />
              Quick responses
            </span>
          </div>
        </div>

        {/* Visual Composition */}
        <div className="relative mx-auto w-full my-[calc(min(100%,80vh)/2)] pointer-events-none">
          <div className="mx-auto w-full">
            {/* Main Circle */}
            <div className="aspect-square w-[min(100%,80vh)] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10 bg-accent/[0.015]">
              {/* Middle Circle */}
              <div className="aspect-square w-[78%] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/10" />
            </div>

            <div className="absolute left-1/2 top-1/2 z-10 w-[76%] -translate-x-1/2 -translate-y-1/2">
              {/* Floating Message Card */}
              <div className="flex items-center gap-1.5 w-fit m-2 -ml-10 rounded-full border border-border/70 bg-bg-surface p-1.5 shadow min-[400px]:gap-2 min-[400px]:p-2 sm:-left-2 sm:p-2.5">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent/9 text-accent min-[400px]:size-8">
                  <MessageCircle
                    className="size-3.5 min-[400px]:size-4"
                    strokeWidth={2}
                  />
                </div>

                <div className="min-w-0 mr-0.75">
                  <p className="text-[8.5px] font-bold leading-tight text-text-primary min-[400px]:text-[9.5px] sm:text-[10.5px]">
                    We're listening
                  </p>

                  <p className="mt-0.5 whitespace-nowrap text-[7.5px] leading-tight text-text-secondary min-[400px]:text-[8.5px] sm:text-[9.5px]">
                    Every message matters
                  </p>
                </div>
              </div>

              {/* Main Support Card */}
              <div className="relative rotate-[-3deg] rounded-2xl border border-border/70 bg-bg-card/95 p-3 shadow-md min-[400px]:p-3.5 xl:rounded-3xl xl:p-4">
                {/* Decorative Dots */}
                <div className="absolute right-[-8px] top-[-8px] size-2.5 rounded-full bg-primary/30" />
                <div className="absolute bottom-[-8px] left-[-8px] size-1.5 rounded-full bg-accent/50" />

                {/* Card Header */}
                <div className="flex items-center justify-between border-b border-border/70 pb-2.5 xl:pb-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow xl:size-9">
                      <Headphones className="size-4 xl:size-[18px]" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold leading-tight text-text-primary xl:text-xs">
                        ShopCart Support
                      </p>

                      <div className="mt-1 flex items-center gap-1">
                        <span className="size-1.5 shrink-0 rounded-full bg-success" />
                        <span className="text-[9.5px] font-medium leading-tight text-text-secondary xl:text-[10.5px]">
                          Here to help you
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent/9 text-primary">
                    <Sparkles className="size-3.5" />
                  </div>
                </div>

                {/* Chat Content */}
                <div className="space-y-2.5 py-3 xl:space-y-3 xl:py-4">
                  {/* Support Message */}
                  <div className="w-fit rounded-full rounded-tl-sm bg-bg-hover px-2.5 py-2 xl:px-3 xl:py-2.5">
                    <p className="text-[9px] leading-[1.6] text-text-primary xl:text-[11px]">
                      Hi there! 👋 How can we make your shopping experience
                      better today?
                    </p>
                  </div>

                  {/* User Message */}
                  <div className="ml-auto w-fit max-w-[90%] rounded-full rounded-tr-sm bg-primary px-2.5 py-2 xl:px-3 xl:py-2.5">
                    <p className="text-[9px] leading-[1.6] text-white xl:text-[11px]">
                      I need a little help with my order.
                    </p>
                  </div>

                  {/* Typing Indicator */}
                  <div className="flex w-fit items-center gap-2 rounded-full rounded-tl-sm bg-bg-hover px-3 py-2">
                    <span className="flex shrink-0 items-center gap-0.5">
                      <span className="size-1 rounded-full bg-primary/60" />
                      <span className="size-1 rounded-full bg-primary/60" />
                      <span className="size-1 rounded-full bg-primary/60" />
                    </span>

                    <p className="text-[8px] font-medium leading-tight text-text-secondary xl:text-[9px]">
                      We're listening...
                    </p>
                  </div>
                </div>

                {/* Message Input Decoration */}
                <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-bg-surface px-2.5 py-2 xl:px-3">
                  <span className="truncate text-[8px] text-text-secondary xl:text-[9px]">
                    Write your message...
                  </span>

                  <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary text-white">
                    <ArrowRight className="size-3" />
                  </div>
                </div>
              </div>

              {/* Floating Email Card */}
              <div className="flex items-center gap-1.5 w-fit m-2 ml-auto -mr-6 rounded-full border border-border/70 bg-bg-surface p-1.5 shadow min-[400px]:gap-2 min-[400px]:p-2 sm:-right-2 sm:p-2.5">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary min-[400px]:size-8">
                  <Mail
                    className="size-3.5 min-[400px]:size-4"
                    strokeWidth={2}
                  />
                </div>

                <div className="min-w-0 mr-1">
                  <p className="text-[8.5px] font-bold leading-tight text-text-primary min-[400px]:text-[9.5px] sm:text-[10.5px]">
                    Stay connected
                  </p>

                  <p className="mt-0.5 whitespace-nowrap text-[7.5px] leading-tight text-text-secondary min-[400px]:text-[8.5px] sm:text-[9.5px]">
                    One message away
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Hint */}
      <div className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 items-center justify-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-text-secondary/70 lg:flex">
        <ArrowDown size={12} />
        Explore contact options
      </div>
    </section>
  );
};

export default React.memo(ContactHero);
