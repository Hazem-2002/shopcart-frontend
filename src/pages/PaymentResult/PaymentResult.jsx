import React from "react";
import { Link, useLocation } from "react-router-dom";

// Icons
import {
  CheckCircle2,
  XCircle,
  Clock3,
  ShoppingBag,
  ArrowRight,
  Package,
  RefreshCw,
} from "lucide-react";

// Components
import Button from "../../components/UI/Button";

const paymentStates = {
  success: {
    icon: CheckCircle2,
    title: "Payment Successful!",
    description:
      "Your payment has been completed successfully. Thank you for shopping with us!",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/15",
    label: "Payment Confirmed",
    primaryAction: "View My Orders",
    primaryLink: "/orders",
    secondaryAction: "Continue Shopping",
    secondaryLink: "/shop",
  },

  failed: {
    icon: XCircle,
    title: "Payment Failed",
    description:
      "Unfortunately, we couldn't process your payment. Please try again.",
    color: "text-red-500",
    bg: "bg-red-500/10",
    border: "border-red-500/15",
    label: "Payment Unsuccessful",
    primaryAction: "Try Again",
    primaryLink: "/cart",
    secondaryAction: "Continue Shopping",
    secondaryLink: "/shop",
  },

  pending: {
    icon: Clock3,
    title: "Payment Processing",
    description:
      "Your payment is being processed. Please wait while we confirm your transaction.",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/15",
    label: "Awaiting Confirmation",
    primaryAction: "View My Orders",
    primaryLink: "/orders",
    secondaryAction: "Continue Shopping",
    secondaryLink: "/shop",
  },
};

const PaymentResult = () => {
  const { search } = useLocation();

  // Get Payment Data From URL
  const params = new URLSearchParams(search);

  const payment = {
    transactionId: params.get("id"),
    orderId: params.get("merchant_order_id"),

    amount: Number(params.get("amount_cents")) / 100,
    currency: params.get("currency") || "EGP",

    success: params.get("success") === "true",
    pending: params.get("pending") === "true",
    errorOccurred: params.get("error_occured") === "true",

    message: params.get("data.message"),
    paymentMethod: params.get("source_data.sub_type"),
    lastFourDigits: params.get("source_data.pan"),

    transactionCode: params.get("txn_response_code"),
    createdAt: params.get("created_at"),
  };

  // Determine Payment Status
  const status = payment.pending
    ? "pending"
    : payment.success && !payment.errorOccurred
      ? "success"
      : "failed";

  const result = paymentStates[status];
  const StatusIcon = result.icon;

  // Format Amount
  const formattedAmount = payment.amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="flex min-h-[65vh] w-full items-center justify-center px-3 py-10 mx-auto min-[400px]:px-4 sm:px-6 sm:py-14 md:w-[85%] lg:w-[75%]  xl:w-[65%] 2xl:w-[55%]">
      {" "}
      <div className="w-full rounded-xl border border-border bg-bg-card px-4 py-8 text-center shadow-sm min-[400px]:px-5 min-[400px]:py-10 sm:rounded-2xl sm:px-8 sm:py-12">
        {/* Status Icon */}
        <div
          className={`mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl border ${result.bg} ${result.border} min-[400px]:size-[72px] sm:mb-6 sm:size-20 sm:rounded-[1.5rem]`}
        >
          <StatusIcon
            className={`size-8 ${result.color} min-[400px]:size-9 sm:size-10`}
            strokeWidth={1.6}
          />
        </div>

        {/* Status Badge */}
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border ${result.border} ${result.bg} px-3 py-1 text-[10px] font-semibold ${result.color} min-[400px]:text-xs`}
        >
          {result.label}
        </span>

        {/* Heading */}
        <h1 className="mt-4 text-xl font-bold tracking-tight text-text-primary min-[400px]:text-2xl sm:text-[28px]">
          {result.title}
        </h1>

        {/* Description */}
        <p className="mx-auto mt-2 text-[11px] leading-relaxed text-text-secondary min-[400px]:text-xs sm:mt-3 sm:text-sm sm:leading-6">
          {result.description}
        </p>

        {/* Transaction Details */}
        <div className="mt-7 rounded-xl border border-border bg-bg-surface p-3 text-left min-[400px]:p-4 sm:mt-8">
          {/* Header */}
          <div className="flex items-center gap-2">
            <Package className="size-4 text-primary" />

            <h3 className="text-xs font-semibold text-text-primary sm:text-sm">
              Transaction Details
            </h3>
          </div>

          {/* Details */}
          <div className="mt-3 space-y-3 text-[11px] min-[400px]:text-xs">
            {/* Transaction ID */}
            {payment.transactionId && (
              <div className="flex items-center justify-between gap-3">
                <span className="shrink-0 text-text-secondary">
                  Transaction ID
                </span>

                <span className="break-all text-right font-medium text-text-primary">
                  {payment.transactionId}
                </span>
              </div>
            )}

            {/* Order ID */}
            {payment.orderId && (
              <div className="flex items-center justify-between gap-3">
                <span className="shrink-0 text-text-secondary">Order ID</span>

                <span className="break-all text-right font-medium text-text-primary">
                  {payment.orderId}
                </span>
              </div>
            )}

            {/* Amount */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-text-secondary">Amount Paid</span>

              <span className="font-bold text-text-primary">
                {formattedAmount} {payment.currency}
              </span>
            </div>

            {/* Payment Method */}
            {payment.paymentMethod && (
              <div className="flex items-center justify-between gap-3">
                <span className="text-text-secondary">Payment Method</span>

                <span className="text-right font-medium text-text-primary">
                  {payment.paymentMethod}
                  {payment.lastFourDigits && ` •••• ${payment.lastFourDigits}`}
                </span>
              </div>
            )}

            {/* Transaction Code */}
            {payment.transactionCode && (
              <div className="flex items-center justify-between gap-3">
                <span className="text-text-secondary">Transaction Code</span>

                <span className="font-medium text-text-primary">
                  {payment.transactionCode}
                </span>
              </div>
            )}

            {/* Payment Message */}
            {payment.message && (
              <div className="flex items-center justify-between gap-3">
                <span className="text-text-secondary">Message</span>

                <span className="font-medium text-text-primary">
                  {payment.message}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-col gap-2.5 sm:mt-8">
          <Button
            component={Link}
            to={result.primaryLink}
            variant="contained"
            startIcon={
              status === "failed" ? (
                <RefreshCw className="size-4 shrink-0" />
              ) : (
                <Package className="size-4 shrink-0" />
              )
            }
            endIcon={<ArrowRight className="size-4 shrink-0" />}
          >
            {result.primaryAction}
          </Button>

          <Button
            component={Link}
            to={result.secondaryLink}
            variant="outlined"
            startIcon={<ShoppingBag className="size-4 shrink-0" />}
          >
            {result.secondaryAction}
          </Button>
        </div>

        {/* Footer */}
        <p className="mt-6 text-[10px] text-text-secondary sm:text-xs">
          Thank you for choosing Shop Cart!
        </p>
      </div>
    </div>
  );
};

export default React.memo(PaymentResult);
