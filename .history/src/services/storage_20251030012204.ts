// src/services/storage.ts

export function getFromStorage(key: string) {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  }
  
  export function saveToStorage(key: string, data: any) {
    localStorage.setItem(key, JSON.stringify(data));
  }
  
  export function removeFromStorage(key: string) {
    localStorage.removeItem(key);
  }