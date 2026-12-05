let wishlistQueue = Promise.resolve();

export const queueWishlistRequest = (request) => {
  wishlistQueue = wishlistQueue.catch(() => {}).then(() => request());

  return wishlistQueue;
};
