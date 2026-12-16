let productQueue = Promise.resolve();
let queueLength = 0;

export const queueProductRequest = (request) => {
  queueLength++;

  const currentRequest = productQueue
    .catch(() => {})
    .then(() => request())
    .finally(() => {
      queueLength--;
    });

  productQueue = currentRequest;

  return currentRequest;
};

export const getProductQueueLength = () => queueLength;
