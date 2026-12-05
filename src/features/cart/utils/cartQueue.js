let cartQueue = Promise.resolve();

export const queueCartRequest = (request) => {
  cartQueue = cartQueue.catch(() => {}).then(() => request());

  return cartQueue;
};
