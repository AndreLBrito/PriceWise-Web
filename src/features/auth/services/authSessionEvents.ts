const sessionExpiredEventName = 'pricewise:session-expired';

export const authSessionEvents = {
  emitSessionExpired() {
    window.dispatchEvent(new Event(sessionExpiredEventName));
  },
  subscribeToSessionExpired(callback: () => void) {
    window.addEventListener(sessionExpiredEventName, callback);

    return () => window.removeEventListener(sessionExpiredEventName, callback);
  },
};
