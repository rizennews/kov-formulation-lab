export type StoredUser = { name: string; email: string; password?: string };
export type StoredSession = { name: string; email: string };
export type StoredProfile = { name: string; email: string; phone: string; address: string; city: string };
export type StoredOrderItem = { slug?: string; name: string; price: string; image?: string; size?: string; qty: number };
export type StoredOrder = {
  id: string;
  items: StoredOrderItem[];
  subtotal: number;
  discount?: number;
  shippingMethod?: string;
  shippingCost?: number;
  shippingDiscount?: number;
  total?: number;
  coupon?: string | null;
  customer: { name: string; email: string; phone?: string; address?: string; city?: string; notes?: string };
  mode?: "guest" | "login";
  createdAt: string;
  status: string;
};

const KEYS = {
  cart: "kov-cart",
  orders: "kov-orders",
  lastOrder: "kov-last-order",
  user: "kov-user",
  session: "kov-session",
  profile: "kov-profile",
  wishlist: "kov-wishlist",
  notify: "kov-notify",
} as const;

function hasWindow() {
  return typeof window !== "undefined";
}

function readJSON<T>(key: string, fallback: T): T {
  if (!hasWindow()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  if (!hasWindow()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function remove(key: string) {
  if (!hasWindow()) return;
  try { window.localStorage.removeItem(key); } catch {}
}

export const store = {
  keys: KEYS,
  getCart: <T>(fallback: T) => readJSON<T>(KEYS.cart, fallback),
  setCart: (value: unknown) => writeJSON(KEYS.cart, value),

  getOrders: () => readJSON<StoredOrder[]>(KEYS.orders, []),
  setOrders: (orders: StoredOrder[]) => writeJSON(KEYS.orders, orders),
  addOrder: (order: StoredOrder) => {
    const orders = readJSON<StoredOrder[]>(KEYS.orders, []);
    const next = [order, ...orders];
    writeJSON(KEYS.orders, next);
    writeJSON(KEYS.lastOrder, order);
    return next;
  },
  getLastOrder: () => readJSON<StoredOrder | null>(KEYS.lastOrder, null),
  getOrderById: (id: string) => readJSON<StoredOrder[]>(KEYS.orders, []).find((o) => o.id === id) || null,
  updateOrder: (id: string, updater: (order: StoredOrder) => StoredOrder) => {
    const next = readJSON<StoredOrder[]>(KEYS.orders, []).map((o) => (o.id === id ? updater(o) : o));
    writeJSON(KEYS.orders, next);
    return next;
  },

  getUser: () => readJSON<StoredUser | null>(KEYS.user, null),
  setUser: (user: StoredUser) => writeJSON(KEYS.user, user),
  getSession: () => readJSON<StoredSession | null>(KEYS.session, null),
  setSession: (session: StoredSession) => writeJSON(KEYS.session, session),
  clearSession: () => remove(KEYS.session),
  getProfile: () => readJSON<StoredProfile | null>(KEYS.profile, null),
  setProfile: (profile: StoredProfile) => writeJSON(KEYS.profile, profile),

  getWishlist: () => readJSON<string[]>(KEYS.wishlist, []),
  setWishlist: (slugs: string[]) => writeJSON(KEYS.wishlist, slugs),

  getRecentlyViewed: () => readJSON<string[]>("kov-recently-viewed", []),
  addRecentlyViewed: (slug: string) => {
    const list = readJSON<string[]>("kov-recently-viewed", []);
    const next = [slug, ...list.filter((s) => s !== slug)].slice(0, 8);
    writeJSON("kov-recently-viewed", next);
    return next;
  },

  getCompare: () => readJSON<string[]>("kov-compare", []),
  setCompare: (slugs: string[]) => writeJSON("kov-compare", slugs),
  toggleCompare: (slug: string) => {
    const list = readJSON<string[]>("kov-compare", []);
    const next = list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug].slice(0, 4);
    writeJSON("kov-compare", next);
    return next;
  },

  getNotify: () => readJSON<Array<{ productName: string; email: string; at: string }>>(KEYS.notify, []),
  addNotify: (entry: { productName: string; email: string; at: string }) => {
    const list = readJSON<Array<{ productName: string; email: string; at: string }>>(KEYS.notify, []);
    const next = [entry, ...list];
    writeJSON(KEYS.notify, next);
    return next;
  },

  getReviews: (productSlug: string) => readJSON<Array<{ name: string; rating: number; comment: string; date: string }>>(`kov-reviews-${productSlug}`, []),
  addReview: (productSlug: string, review: { name: string; rating: number; comment: string; date: string }) => {
    const key = `kov-reviews-${productSlug}`;
    const list = readJSON<Array<{ name: string; rating: number; comment: string; date: string }>>(key, []);
    const next = [review, ...list];
    writeJSON(key, next);
    return next;
  },
};
