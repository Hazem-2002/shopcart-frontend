let orderQueue = Promise.resolve();
let queueLength = 0;

export const queueOrderRequest = (request) => {
  queueLength++;

  const currentRequest = orderQueue
    .catch(() => {})
    .then(() => request())
    .finally(() => {
      queueLength--;
    });

  orderQueue = currentRequest;

  return currentRequest;
};

export const getOrderQueueLength = () => queueLength;
