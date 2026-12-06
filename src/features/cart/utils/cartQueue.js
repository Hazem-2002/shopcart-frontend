let cartQueue = Promise.resolve();
let queueLength = 0;

export const queueCartRequest = (request) => {
  queueLength++;

  const currentRequest = cartQueue
    .catch(() => {})
    .then(() => request())
    .finally(() => {
      queueLength--;
    });

  cartQueue = currentRequest;

  return currentRequest;
};

export const getCartQueueLength = () => queueLength;
