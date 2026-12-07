const CART_TOKEN_KEY = "kd_guest_cart_token";
const ORDER_TOKEN_KEY = "kd_guest_order_token";
const IDEMPOTENCY_KEY = "kd_checkout_idempotency";
const IDEMPOTENCY_CART_KEY = "kd_checkout_idempotency_cart";

const canUseStorage = () => typeof window !== "undefined";

const read = (key: string) => {
  if (!canUseStorage()) {
    return "";
  }

  return window.localStorage.getItem(key) || "";
};

const write = (key: string, value: string) => {
  if (!canUseStorage() || !value) {
    return;
  }

  window.localStorage.setItem(key, value);
};

export const getGuestCartToken = () => read(CART_TOKEN_KEY);

export const setGuestCartToken = (token: string) => {
  write(CART_TOKEN_KEY, token.trim());
};

export const getGuestOrderToken = () => read(ORDER_TOKEN_KEY);

export const setGuestOrderToken = (token: string) => {
  write(ORDER_TOKEN_KEY, token.trim());
};

export const clearGuestOrderToken = () => {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(ORDER_TOKEN_KEY);
};

export const clearGuestCartToken = () => {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(CART_TOKEN_KEY);
};

export const buildCheckoutCartFingerprint = (
  items: Array<{ productId?: string; weight?: string; quantity?: number }> = []
) =>
  items
    .map((item) => {
      const productId = String(item.productId || "").trim();
      const weight = String(item.weight || "").trim();
      const quantity = Number(item.quantity || 0);
      return `${productId}:${weight}:${quantity}`;
    })
    .filter((entry) => !entry.startsWith(":"))
    .sort()
    .join("|");

export const clearCheckoutIdempotencyKey = () => {
  if (!canUseStorage()) {
    return;
  }

  window.sessionStorage.removeItem(IDEMPOTENCY_KEY);
  window.sessionStorage.removeItem(IDEMPOTENCY_CART_KEY);
};

export const hasCheckoutIdempotencyKey = () => {
  if (!canUseStorage()) {
    return false;
  }

  return /^[A-Za-z0-9_-]{8,80}$/.test(
    window.sessionStorage.getItem(IDEMPOTENCY_KEY) || ""
  );
};

/** Drop a stale checkout key when the cart no longer matches it. Does not create a key. */
export const syncCheckoutIdempotencyWithCart = (cartFingerprint = "") => {
  if (!canUseStorage()) {
    return false;
  }

  const fingerprint = String(cartFingerprint || "").trim();
  const existingCart = window.sessionStorage.getItem(IDEMPOTENCY_CART_KEY) || "";

  if (fingerprint && existingCart && fingerprint !== existingCart) {
    clearCheckoutIdempotencyKey();
  }

  if (!fingerprint) {
    clearCheckoutIdempotencyKey();
  }

  return hasCheckoutIdempotencyKey();
};

/**
 * Returns a stable key for the current cart fingerprint.
 * If the cart changed since the last checkout attempt, a new key is issued
 * so Magic Checkout cannot resume a stale pending order.
 */
export const getCheckoutIdempotencyKey = (cartFingerprint = "") => {
  if (!canUseStorage()) {
    return "";
  }

  const existing = window.sessionStorage.getItem(IDEMPOTENCY_KEY) || "";
  const existingCart = window.sessionStorage.getItem(IDEMPOTENCY_CART_KEY) || "";
  const fingerprint = String(cartFingerprint || "").trim();

  if (
    fingerprint &&
    existingCart &&
    fingerprint !== existingCart
  ) {
    clearCheckoutIdempotencyKey();
  }

  const current = window.sessionStorage.getItem(IDEMPOTENCY_KEY) || "";
  if (/^[A-Za-z0-9_-]{8,80}$/.test(current)) {
    if (fingerprint && !window.sessionStorage.getItem(IDEMPOTENCY_CART_KEY)) {
      window.sessionStorage.setItem(IDEMPOTENCY_CART_KEY, fingerprint);
    }
    return current;
  }

  const key = window.crypto.randomUUID();
  window.sessionStorage.setItem(IDEMPOTENCY_KEY, key);
  if (fingerprint) {
    window.sessionStorage.setItem(IDEMPOTENCY_CART_KEY, fingerprint);
  }
  return key;
};
