// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export interface CachePort<T> {
  get(key: string): Promise<T | undefined>;
  set(key: string, value: T, ttlSeconds: number): Promise<void>;
}
