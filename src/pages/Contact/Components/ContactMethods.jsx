import React from "react";
import { Mail, Phone, MapPin, ArrowUpRight, Headset } from "lucide-react";

const contactMethods = [
  {
    id: 1,
    title: "Email support",
    description: "For questions and general inquiries",
    value: "support@shopcart.com",
    href: "mailto:hazem.mahmoud.dev@gmail.com",
    icon: Mail,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    action: "Send an Email",
  },
  {
    id: 2,
    title: "Call our team",
    description: "Speak directly with our support team",
    value: "+20 102 361 2348",
    href: "tel:+201023612348",
    icon: Phone,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    action: "Give Us a Call",
  },
  {
    id: 3,
    title: "Visit us",
    description: "Find our office and come say hello",
    value: "Mansoura, Egypt",
    href: "https://maps.google.com/?q=Mansoura,Egypt",
    icon: MapPin,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    action: "Get Directions",
    external: true,
  },
];

const ContactMethods = () => {
  return (
    <section id="methods" className="section-container bg-bg-main">
      {/* Section Heading */}
      <div className="mx-auto mb-9 text-center sm:mb-11">
        <span className="mb-3 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-primary min-[400px]:text-[10px] sm:text-[11px]">
          <span className="size-1.5 rounded-full bg-primary" />
          Contact options
        </span>

        <h2 className="text-xl font-black tracking-[-0.035em] text-text-primary min-[400px]:text-[1.35rem] sm:text-[1.65rem] lg:text-[1.9rem]">
          How can we <span className="text-primary">help?</span>
        </h2>

        <p className="mx-auto mt-2.5 text-[11px] leading-[1.8] text-text-secondary min-[400px]:text-xs sm:mt-3 sm:text-[13px] lg:text-sm">
          Choose the easiest way to get in touch with our team. We're always
          ready to help.
        </p>
      </div>

      {/* Contact Panel */}
      <div className="relative isolate overflow-hidden rounded-2xl border border-border/70 bg-bg-surface shadow sm:rounded-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Intro Side */}
          <div className="relative flex flex-col justify-between overflow-hidden border-b border-border/70 p-5 sm:p-7 lg:border-b-0 lg:border-r lg:p-8">
            <div>
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary sm:size-12">
                <Headset size={22} strokeWidth={1.7} />
              </div>

              <h3 className="mt-5 text-[17px] font-bold leading-snug tracking-tight text-text-primary min-[400px]:text-lg sm:text-xl lg:text-[21px]">
                Let's find the best way to connect.
              </h3>

              <p className="mt-3 text-[11px] leading-[1.9] text-text-secondary min-[400px]:text-xs sm:text-[13px] lg:text-sm">
                Whether you have a question, need assistance, or just want to
                say hello, we're only a message away.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2.5 rounded-xl bg-bg-hover/70 p-3 sm:mt-8 sm:p-3.5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span className="size-2 rounded-full bg-primary" />
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-text-primary min-[400px]:text-xs">
                  Here to make things easier
                </p>
                <p className="mt-0.5 text-[9px] text-text-secondary min-[400px]:text-[10px] sm:text-[11px] lg:text-xs">
                  Friendly support, whenever you need it.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Methods */}
          <div className="space-y-2 p-2 min-[375px]:space-y-2.5 min-[375px]:p-2.5 sm:space-y-3 sm:p-4 lg:space-y-3 lg:p-5">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;

              return (
                <a
                  key={method.id}
                  href={method.href}
                  target={method.external ? "_blank" : undefined}
                  rel={method.external ? "noreferrer" : undefined}
                  className="group flex min-w-0 items-center gap-2 rounded-lg border border-border/50 p-2.5 transition-all duration-300 hover:border-primary/15 hover:bg-bg-hover/70 min-[375px]:gap-2.5 min-[375px]:rounded-xl min-[375px]:p-3 min-[400px]:gap-3 min-[400px]:p-3.5 sm:gap-4 sm:p-4"
                >
                  {/* Icon */}
                  <div
                    className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${method.iconBg} ${method.iconColor} transition-transform duration-300 group-hover:scale-105 will-change-transform min-[375px]:size-10 min-[375px]:rounded-xl sm:size-11`}
                  >
                    <Icon
                      className="size-[17px] min-[375px]:size-[18px] sm:size-5"
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5 min-[375px]:gap-x-2">
                      <h4 className="text-[10px] font-bold leading-tight text-text-primary min-[375px]:text-[11px] min-[400px]:text-xs sm:text-[13px] lg:text-sm">
                        {method.title}
                      </h4>

                      <span className="font-mono text-[8px] font-medium leading-none text-text-secondary/50 min-[375px]:text-[9px] sm:text-[10px]">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="mt-1 text-[9px] leading-[1.6] text-text-secondary min-[375px]:text-[10px] min-[400px]:text-[11px] sm:text-xs">
                      {method.description}
                    </p>

                    <p className="mt-1 truncate text-[10px] font-semibold leading-snug text-primary min-[375px]:text-[11px] min-[400px]:text-xs sm:text-[13px]">
                      {method.value}
                    </p>
                  </div>

                  {/* Action */}
                  <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                    <span className="hidden text-[10px] font-medium text-text-secondary transition-colors group-hover:text-primary xl:inline">
                      {method.action}
                    </span>

                    <div className="flex size-7 items-center justify-center rounded-full text-text-secondary transition-all duration-300 group-hover:bg-primary group-hover:text-white min-[375px]:size-8 sm:size-9">
                      <ArrowUpRight className="size-3.5 min-[375px]:size-[15px] sm:size-4" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(ContactMethods);
