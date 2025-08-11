export const isBrowser = () => typeof window !== "undefined";

export const storage = {
  get<T>(key: string): T | null {
    if (!isBrowser()) return null;
    try {
      const v = window.localStorage.getItem(key);
      return v ? (JSON.parse(v) as T) : null;
    } catch {
      return null;
    }
  },
  set<T>(key: string, value: T) {
    if (!isBrowser()) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  },
  remove(key: string) {
    if (!isBrowser()) return;
    try {
      window.localStorage.removeItem(key);
    } catch {}
  },
};
