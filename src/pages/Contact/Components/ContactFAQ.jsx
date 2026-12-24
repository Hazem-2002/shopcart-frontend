import React, { useState } from "react";

// Icons
import { ChevronDown, CircleHelp } from "lucide-react";

const faqs = [
  {
    id: 1,
    question: "How can I track my order?",
    answer:
      "You can track your order by logging into your ShopCart account and visiting the Orders section. There, you'll find the latest status and delivery updates for your purchases.",
  },
  {
    id: 2,
    question: "What payment methods do you accept?",
    answer:
      "ShopCart supports secure online payments through the available payment options at checkout. You can review the supported methods before confirming your order.",
  },
  {
    id: 3,
    question: "Can I cancel or modify my order?",
    answer:
      "If your order hasn't been processed or shipped yet, you may be able to request a cancellation or modification. Contact our support team as soon as possible for assistance.",
  },
  {
    id: 4,
    question: "How can I request a refund?",
    answer:
      "If you're eligible for a refund, reach out to our support team with your order details. We'll help you review your request and guide you through the next steps.",
  },
  {
    id: 5,
    question: "How do I update my account information?",
    answer:
      "Simply sign in to your ShopCart account and open your profile settings. You can update your personal information and manage your saved addresses from there.",
  },
];

const ContactFAQ = () => {
  const [activeId, setActiveId] = useState(0);

  const toggleFAQ = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-bg-main">
      <div className="section-container">
        {/* Section Heading */}
        <div className="mx-auto mb-9 text-center sm:mb-11">
          <span className="mb-3 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-primary min-[400px]:text-[10px] sm:text-[11px]">
            <span className="size-1.5 rounded-full bg-primary" />
            Frequently asked questions
          </span>

          <h2 className="text-xl font-black tracking-[-0.035em] text-text-primary min-[400px]:text-[1.35rem] sm:text-[1.65rem] lg:text-[1.9rem]">
            Got questions?{" "}
            <span className="text-primary">We've got answers.</span>
          </h2>

          <p className="mx-auto mt-2.5 text-[11px] leading-[1.8] text-text-secondary min-[400px]:text-xs sm:mt-3 sm:text-[13px] lg:text-sm">
            Find quick answers to some of the most common questions about
            ShopCart.
          </p>
        </div>

        {/* FAQ Content */}
        <div className="mx-auto grid max-w-[1050px] grid-cols-1 gap-5 lg:grid-cols-[0.7fr_1.3fr] lg:gap-8">
          {/* Intro Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-border/70 bg-bg-surface p-4 shadow min-[400px]:p-5 sm:rounded-2xl sm:p-6 lg:min-h-[300px] lg:p-7">
            <div className="relative">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary sm:size-12">
                <CircleHelp className="size-5 sm:size-6" strokeWidth={1.7} />
              </div>

              <h3 className="mt-4 text-base font-bold tracking-tight text-text-primary sm:mt-5 sm:text-lg">
                Still have questions?
              </h3>

              <p className="mt-2 text-[11px] leading-[1.9] text-text-secondary min-[400px]:text-xs sm:text-[13px]">
                Can't find what you're looking for? Our support team is ready to
                help you with anything you need.
              </p>
            </div>

            <div className="relative mt-5 border-t border-border/70 pt-4 sm:mt-7 sm:pt-5">
              <p className="text-[10px] font-semibold text-text-primary sm:text-xs">
                We're just one message away.
              </p>
              <p className="mt-1 text-[9px] text-text-secondary sm:text-[11px]">
                Your satisfaction matters to us.
              </p>
            </div>
          </div>

          {/* Questions */}
          <div className="min-w-0 space-y-2.5 sm:space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeId === faq.id;

              return (
                <article
                  key={faq.id}
                  className={`overflow-hidden rounded-xl shadow border bg-bg-surface transition-colors duration-300 sm:rounded-2xl ${
                    isOpen
                      ? "border-border"
                      : "border-border/70 hover:border-primary/15"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-3 p-3.5 text-left cursor-pointer sm:gap-4 sm:p-4"
                  >
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-lg text-[9px] font-bold transition-colors duration-300 sm:size-8 sm:text-[10px] ${
                        isOpen
                          ? "bg-primary text-white"
                          : "bg-primary/10 text-text-secondary"
                      }`}
                    >
                      0{index + 1}
                    </span>

                    <span className="min-w-0 flex-1 text-[11px] font-semibold leading-relaxed text-text-primary min-[400px]:text-xs sm:text-[13px] lg:text-sm">
                      {faq.question}
                    </span>

                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 bg-primary/10 text-primary"
                          : "text-text-secondary"
                      }`}
                    >
                      <ChevronDown className="size-4" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-border/50 px-3.5 pb-4 pl-[3.25rem] pt-3 sm:px-4 sm:pb-5 sm:pl-16 sm:pt-3.5">
                        <p className="text-[10px] leading-[1.9] text-text-secondary min-[400px]:text-[11px] sm:text-xs lg:text-[13px]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(ContactFAQ);
