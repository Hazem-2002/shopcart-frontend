let wishlistQueue = Promise.resolve();
let queueLength = 0;

export const queueWishlistRequest = (request) => {
  queueLength++;

  const currentRequest = wishlistQueue
    .catch(() => {})
    .then(() => request())
    .finally(() => {
      queueLength--;
    });

  wishlistQueue = currentRequest;

  return currentRequest;
};

export const getWishlistQueueLength = () => queueLength;
