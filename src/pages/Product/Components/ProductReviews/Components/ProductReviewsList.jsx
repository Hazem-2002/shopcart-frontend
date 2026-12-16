import React from "react";

// Components
import ProductReviewCard from "./ProductReviewCard";

const ProductReviewsList = ({
  reviews = [],
  currentUser,
  handleUpdate,
  handleDelete,
}) => {
  return (
    <div className="flex flex-col">
      {reviews.map((review) => (
        <ProductReviewCard
          key={review._id}
          review={review}
          currentUser={currentUser}
          handleUpdate={handleUpdate}
          handleDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default React.memo(ProductReviewsList);
