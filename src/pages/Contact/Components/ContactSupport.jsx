import React from "react";
import {
  PackageCheck,
  CreditCard,
  UserRound,
  Headphones,
  ArrowUpRight,
} from "lucide-react";

const supportTopics = [
  {
    id: 1,
    title: "Orders & Delivery",
    description:
      "Track your orders, check delivery updates, or get help with a delayed shipment.",
    icon: PackageCheck,
    tag: "Order assistance",
  },
  {
    id: 2,
    title: "Payments & Refunds",
    description:
      "Questions about payment methods, transactions, refunds, or billing issues.",
    icon: CreditCard,
    tag: "Payment support",
  },
  {
    id: 3,
    title: "Account & Profile",
    description:
      "Need help with your account, personal details, login, or account security?",
    icon: UserRound,
    tag: "Account help",
  },
  {
    id: 4,
    title: "General Assistance",
    description:
      "Something else on your mind? We're happy to help with any other questions.",
    icon: Headphones,
    tag: "We're listening",
  },
];

const ContactSupport = () => {
  return (
    <section id="help" className="section-container bg-bg-main">
      {/* Section Heading */}
      <div className="mx-auto mb-9 text-center sm:mb-11">
        <span className="mb-3 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-primary min-[400px]:text-[10px] sm:text-[11px]">
          <span className="size-1.5 rounded-full bg-primary" />
          Customer support
        </span>

        <h2 className="text-xl font-black tracking-[-0.035em] text-text-primary min-[400px]:text-[1.35rem] sm:text-[1.65rem] lg:text-[1.9rem]">
          What can we <span className="text-primary">help you with?</span>
        </h2>

        <p className="mx-auto mt-2.5 text-[11px] leading-[1.8] text-text-secondary min-[400px]:text-xs sm:mt-3 sm:text-[13px] lg:text-sm">
          Whatever you need, we're here to make your ShopCart experience easier.
        </p>
      </div>

      {/* Support Topics */}
      <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4 lg:gap-5">
        {supportTopics.map((topic, index) => {
          const Icon = topic.icon;

          return (
            <article
              key={topic.id}
              className="group relative flex min-w-0 gap-3 overflow-hidden rounded-xl border border-border/70 bg-bg-surface p-3.5 shadow transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-sm min-[400px]:gap-3.5 min-[400px]:p-4 sm:rounded-2xl sm:gap-4 sm:p-5 lg:p-6"
            >
              {/* Icon */}
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-hover:bg-primary group-hover:text-white will-change-transform min-[400px]:size-11 sm:size-12">
                <Icon
                  className="size-[19px] min-[400px]:size-5 sm:size-[22px]"
                  strokeWidth={1.8}
                />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h3 className="text-[12px] font-bold tracking-tight text-text-primary min-[400px]:text-[13px] sm:text-sm lg:text-[15px]">
                    {topic.title}
                  </h3>

                  <span className="font-mono text-[10px] font-medium text-text-secondary/55 sm:text-[11px]">
                    0{index + 1}
                  </span>
                </div>

                <p className="mt-1 text-[10px] leading-[1.8] text-text-secondary min-[400px]:text-[11px] sm:mt-1.5 sm:text-xs lg:text-[13px]">
                  {topic.description}
                </p>

                <div className="mt-1 inline-flex items-center gap-1.5 text-[9px] font-semibold text-primary/80 min-[400px]:text-[10px] sm:mt-1.5 sm:text-[11px]">
                  <span className="size-1 rounded-full bg-primary/70" />
                  {topic.tag}
                </div>
              </div>

              {/* Decorative Arrow */}
              <div className="absolute right-3 top-3 flex size-6 items-center justify-center rounded-full text-text-secondary/40 transition-all duration-300 group-hover:bg-primary/10 group-hover:text-primary min-[400px]:right-4 min-[400px]:top-4 sm:right-5 sm:top-5">
                <ArrowUpRight className="size-3.5 sm:size-4" />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default React.memo(ContactSupport);
