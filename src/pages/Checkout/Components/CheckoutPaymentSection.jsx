import React from "react";

// Components
import PaymobCheckout from "../../../components/UI/Checkout/PaymobCheckout";

// Icons
import { CreditCard, ShieldCheck } from "lucide-react";

const CheckoutPaymentSection = ({ clientSecret }) => {
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-border bg-bg-card shadow">
      {/* Header */}
      <div className="flex items-center gap-2.5 border-b border-border bg-bg-surface px-3.5 py-3 min-[375px]:gap-3 min-[375px]:px-4 min-[400px]:py-3.5 sm:gap-3.5 sm:px-6 sm:py-4">
        <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary min-[375px]:size-8 min-[400px]:rounded-lg sm:size-9">
          <CreditCard
            className="size-3.5 min-[375px]:size-4 sm:size-[18px]"
            strokeWidth={1.8}
          />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-[12px] font-semibold leading-4 text-text-primary min-[375px]:text-[13px] min-[400px]:text-sm sm:text-base">
            Payment Details
          </h2>

          <p className="mt-0.5 text-[9px] leading-3.5 text-text-secondary min-[375px]:text-[10px] min-[400px]:text-[11px] sm:text-xs">
            Secure and encrypted payment
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/10 px-1.5 py-1 text-[8px] font-medium text-emerald-600 min-[375px]:gap-1.5 min-[375px]:px-2 min-[375px]:text-[9px] sm:text-[10px] dark:text-emerald-400">
          <ShieldCheck
            className="size-2.5 min-[375px]:size-3 sm:size-3.5"
            strokeWidth={2}
          />
          Secure
        </div>
      </div>

      {/* Payment Content */}
      <div className="min-w-0 p-3 min-[400px]:p-4 sm:p-5">
        <PaymobCheckout clientSecret={clientSecret} />
      </div>

      {/* Security Notice */}
      <div className="flex items-center justify-center gap-1.5 px-2 pb-3.5 -mt-5 max-[374px]:-mt-20 max-[664px]:-mt-13 max-[1024px]:-mt-5 text-[10px] text-text-secondary min-[375px]:gap-2 min-[400px]:pb-4 min-[400px]:text-[11px] sm:pb-5 sm:text-xs">
        <ShieldCheck className="size-3.5 shrink-0 text-primary min-[400px]:size-4" />
        <span>Your payment information is securely processed.</span>
      </div>
    </div>
  );
};

export default React.memo(CheckoutPaymentSection);
