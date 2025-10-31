// src/services/storage.ts
export function getFromStorage<T>(key: string): T | null {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  }
  
  export function saveToStorage<T>(key: string, data: T) {
    localStorage.setItem(key, JSON.stringify(data));
  }
  
  export function removeFromStorage(key: string) {
    localStorage.removeItem(key);
  }