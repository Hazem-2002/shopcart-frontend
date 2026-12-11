let addressQueue = Promise.resolve();
let queueLength = 0;

export const queueAddressRequest = (request) => {
  queueLength++;

  const currentRequest = addressQueue
    .catch(() => {})
    .then(() => request())
    .finally(() => {
      queueLength--;
    });

  addressQueue = currentRequest;

  return currentRequest;
};

export const getAddressQueueLength = () => queueLength;
