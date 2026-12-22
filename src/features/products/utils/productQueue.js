let currentController = null;
let queueLength = 0;

export const queueProductRequest = async (request, onQueueChange) => {
  currentController?.abort();

  const controller = new AbortController();
  currentController = controller;

  queueLength = 1;
  onQueueChange?.(queueLength);

  try {
    return await request(controller.signal);
  } finally {
    if (currentController === controller) {
      currentController = null;
      queueLength = 0;
      onQueueChange?.(queueLength);
    }
  }
};

export const getProductQueueLength = () => queueLength;
