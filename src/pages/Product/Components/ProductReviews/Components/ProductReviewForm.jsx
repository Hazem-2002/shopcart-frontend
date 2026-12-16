import React, { useState } from "react";

// Icons
import { Send, UserRound } from "lucide-react";

// Components
import Input from "../../../../../components/UI/Input";
import Rating from "../../../../../components/UI/Rating";
import Button from "../../../../../components/UI/Button";

// toast
import { toast } from "react-toastify";

const ProductReviewForm = ({ currentUser, product, onReviewSubmit }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedComment = comment.trim();

    if (!trimmedComment) return;

    setLoading(true);

    try {
      await onReviewSubmit({
        productId: product._id,
        rating,
        comment: trimmedComment,
      });

      setRating(5);
      setComment("");
    } catch (error) {
      toast.error(
        error.message || "Failed to submit review. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
      {/* COMPOSER HEADER */}
      <div className="flex min-w-0 items-center gap-2 min-[375px]:gap-2.5 sm:gap-3">
        {currentUser?.image?.image_url ? (
          <img
            src={currentUser.image.image_url}
            alt={currentUser.name || "Your profile"}
            className="size-8 shrink-0 rounded-full border border-border/70 object-cover min-[375px]:size-9 sm:size-10"
          />
        ) : (
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-primary/10 text-primary min-[375px]:size-9 sm:size-10">
            <UserRound
              className="size-3.5 min-[375px]:size-4 sm:size-[18px]"
              strokeWidth={1.8}
            />
          </div>
        )}

        <div className="flex min-w-0 flex-col gap-0.5 sm:gap-1">
          <p className="truncate text-[10px] font-semibold leading-tight text-text-primary min-[375px]:text-[11px] sm:text-sm">
            {currentUser?.name || "Write a review"}
          </p>

          <p className="text-[9px] leading-tight text-text-secondary min-[375px]:text-[10px] sm:text-[11px]">
            Share your experience with this product
          </p>
        </div>
      </div>

      {/* RATING SELECTOR */}
      <div className="flex items-center justify-between gap-2">
        <Rating
          value={rating}
          onChange={(event, newValue) => {
            if (newValue !== null) setRating(newValue);
          }}
          readOnly={false}
          showAverage={true}
          showQuantity={false}
          precision={0.5}
          size="small"
          className="[&_.MuiRating-icon]:text-[17px] min-[375px]:[&_.MuiRating-icon]:text-[19px] sm:[&_.MuiRating-icon]:text-[22px] [&_.MuiRating-iconEmpty]:!text-secondary"
        />

        <span className="shrink-0 text-[9px] font-semibold leading-none tabular-nums text-text-secondary min-[375px]:text-[10px] sm:text-xs">
          {rating}/5
        </span>
      </div>

      {/* COMMENT INPUT */}
      <Input
        multiline
        rows={2}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Write your review..."
        maxLength={500}
      />

      {/* COMPOSER FOOTER */}
      <div className="flex items-center justify-between gap-2 mt-2 min-[375px]:gap-3">
        <span className="shrink-0 text-[9px] font-medium leading-none tabular-nums text-text-secondary min-[375px]:text-[10px] sm:text-xs">
          {comment.length}/500
        </span>

        <Button
          type="submit"
          disabled={!comment.trim()}
          loading={loading}
          startIcon={<Send className="size-3 min-[375px]:size-3.5 sm:size-4" />}
        >
          Post Review
        </Button>
      </div>
    </form>
  );
};

export default React.memo(ProductReviewForm);
