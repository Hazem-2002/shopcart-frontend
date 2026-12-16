import React, { useState } from "react";

// Icons
import {
  BadgeCheck,
  CalendarDays,
  UserRound,
  Pencil,
  Trash2,
  X,
  Check,
} from "lucide-react";

// Components
import Input from "../../../../../components/UI/Input";
import Button from "../../../../../components/UI/Button";
import Rating from "../../../../../components/UI/Rating";
import IconButton from "../../../../../components/UI/IconButton";
import CircularProgress from "@mui/material/CircularProgress";

const ProductReviewCard = ({
  review,
  currentUser,
  handleUpdate,
  handleDelete,
}) => {
  const { user, createdAt, rating, comment } = review;
  const [isEditing, setIsEditing] = useState(false);
  const [editedRating, setEditedRating] = useState(rating);
  const [editedComment, setEditedComment] = useState(comment || "");
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const formattedDate = createdAt
    ? new Date(createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  const normalizedRating = Math.min(5, Math.max(0, Number(rating) || 0));

  // Check Review Ownership
  const reviewUserId = user?._id || user?.toString();
  const isMyReview = currentUser?._id?.toString() === reviewUserId?.toString();

  // Start Editing
  const handleEdit = () => {
    setEditedRating(rating);
    setEditedComment(comment || "");
    setIsEditing(true);
  };

  // Cancel Editing
  const handleCancel = () => {
    setEditedRating(rating);
    setEditedComment(comment || "");
    setIsEditing(false);
  };

  // Save Changes
  const handleSave = async () => {
    const trimmedComment = editedComment.trim();

    if (!editedRating || !trimmedComment || isUpdating) return;

    try {
      setIsUpdating(true);

      await handleUpdate({
        reviewId: review._id,
        reviewData: {
          rating: editedRating,
          comment: trimmedComment,
        },
      });

      setIsEditing(false);
    } catch (error) {
      console.log(
        error.message || "Failed to update review. Please try again.",
      );
    } finally {
      setIsUpdating(false);
    }
  };

  const onDelete = async () => {
    if (isDeleting) return;

    try {
      setIsDeleting(true);
      await handleDelete(review._id);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <article className="group min-w-0 border-b border-border/50 py-4 last:border-b-0 sm:py-5">
      {/* REVIEW CARD */}
      <div className="flex min-w-0 gap-2.5 min-[375px]:gap-3 sm:gap-3.5">
        {/* AVATAR */}
        <div className="relative size-9 shrink-0 overflow-hidden rounded-full min-[375px]:size-10 sm:size-11">
          {user?.image?.image_url ? (
            <img
              src={user.image.image_url}
              alt={user?.name || "Customer"}
              className="size-full rounded-full border border-border/60 object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex size-full items-center justify-center rounded-full border border-primary/15 bg-primary/10 text-primary">
              <UserRound size={18} className="sm:size-5" />
            </div>
          )}
        </div>

        {/* REVIEW BODY */}
        <div className="min-w-0 grow">
          {/* HEADER */}
          <div className="relative flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1">
            {/* USER */}
            <div className="flex min-w-0 flex-wrap items-center gap-1.5">
              <h3 className="truncate text-xs font-bold tracking-tight text-text-primary min-[375px]:text-[13px] sm:text-sm">
                {user?.name || "Customer"}
              </h3>

              {review?.isVerifiedPurchase && (
                <span className="inline-flex shrink-0 items-center gap-0.5 text-[8px] font-semibold leading-none text-primary min-[375px]:text-[9px] sm:gap-1 sm:text-[10px]">
                  <BadgeCheck
                    size={10}
                    className="shrink-0 min-[375px]:size-[11px] sm:size-[13px]"
                  />
                  Verified
                </span>
              )}
            </div>

            {/* REVIEW ACTIONS */}
            {isMyReview && !isEditing && (
              <div className="absolute right-0 top-0 z-10 flex shrink-0 items-center gap-1">
                {/* EDIT BUTTON */}
                <IconButton
                  aria-label="Edit your review"
                  size="small"
                  onClick={handleEdit}
                  className="!size-7 !rounded-lg !text-text-secondary hover:!bg-primary/10 hover:!text-primary sm:!size-8"
                >
                  <Pencil size={13} className="sm:size-[15px]" />
                </IconButton>

                {/* DELETE BUTTON */}
                <IconButton
                  aria-label="Delete your review"
                  size="small"
                  onClick={onDelete}
                  disabled={isDeleting}
                  className="!size-7 !rounded-lg !text-text-secondary hover:!bg-danger/10 hover:!border-danger/7 hover:!text-danger disabled:!opacity-70 sm:!size-8"
                >
                  {isDeleting ? (
                    <CircularProgress
                      size={13}
                      thickness={5}
                      className="!text-danger sm:size-[15px]"
                    />
                  ) : (
                    <Trash2 size={13} className="sm:size-[15px]" />
                  )}
                </IconButton>
              </div>
            )}
          </div>

          {/* DATE */}
          <div className="mt-1 flex items-center gap-1 text-[8px] text-text-secondary min-[375px]:text-[9px] sm:gap-1.5 sm:text-[11px]">
            <CalendarDays
              size={10}
              className="shrink-0 min-[375px]:size-[11px] sm:size-3"
            />

            <span>{formattedDate}</span>
          </div>

          {isEditing ? (
            <>
              {/* EDIT RATING */}
              <div className="mt-2">
                <Rating
                  ratingsAverage={editedRating}
                  onChange={(_, newValue) => {
                    if (newValue !== null) setEditedRating(newValue);
                  }}
                  showAverage={false}
                  showQuantity={false}
                  readOnly={false}
                  size="small"
                  precision={0.5}
                  className="!gap-x-1.5 [&_.MuiRating-icon]:!text-[18px] sm:[&_.MuiRating-icon]:!text-xl"
                />
              </div>

              {/* EDIT COMMENT */}
              <div className="mt-2.5 px-2.5 py-2 min-[375px]:px-3 min-[375px]:py-2.5 sm:mt-3 sm:px-3.5 sm:py-3">
                <Input
                  multiline
                  rows={2}
                  value={editedComment}
                  onChange={(e) => setEditedComment(e.target.value)}
                  placeholder="Write your review..."
                  maxLength={500}
                  disabled={isUpdating}
                />

                <div className="mt-1 text-right text-[9px] text-text-secondary sm:text-[10px]">
                  {editedComment.length}/500
                </div>
              </div>

              {/* EDIT ACTIONS */}
              <div className="mt-3 flex items-center justify-end gap-2 sm:mt-3.5">
                <Button
                  type="button"
                  onClick={handleCancel}
                  disabled={isUpdating}
                  variant="outlined"
                  startIcon={<X size={13} />}
                  className="!h-8 !min-h-8 !min-w-[76px] !px-2.5 !text-[11px] sm:!h-9 sm:!min-h-9 sm:!min-w-[88px] sm:!px-3 sm:!text-xs"
                >
                  Cancel
                </Button>

                <Button
                  type="button"
                  variant="contained"
                  onClick={handleSave}
                  disabled={
                    !editedRating ||
                    !editedComment.trim() ||
                    (Number(editedRating) === Number(rating) &&
                      editedComment.trim() === (comment || "").trim() &&
                      !isUpdating)
                  }
                  loading={isUpdating}
                  startIcon={!isUpdating && <Check size={13} />}
                  className="!h-8 !min-h-8 !min-w-[112px] !px-3 !text-[11px] sm:!h-9 sm:!min-h-9 sm:!min-w-[130px] sm:!px-3.5 sm:!text-xs"
                >
                  {isUpdating ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </>
          ) : (
            <>
              {/* RATING & STARS */}
              <Rating
                ratingsAverage={normalizedRating}
                showAverage
                showQuantity={false}
                readOnly
                size="small"
                precision={0.1}
                className="mt-2 !gap-x-1.5 [&_.MuiRating-icon]:!text-[14px] sm:[&_.MuiRating-icon]:!text-base [&_span]:!text-[10px] sm:[&_span]:!text-[11px]"
              />

              {/* COMMENT */}
              <div className="mt-2.5 rounded-xl border border-border/70 bg-bg-main/60 px-2.5 py-2 min-[375px]:rounded-[14px] min-[375px]:px-3 min-[375px]:py-2.5 sm:mt-3 sm:rounded-2xl sm:px-3.5 sm:py-3">
                <p className="break-words whitespace-pre-wrap text-[11px] leading-[1.7] text-text-primary min-[375px]:text-xs sm:text-[13px] sm:leading-relaxed">
                  {comment}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );
};

export default React.memo(ProductReviewCard);
