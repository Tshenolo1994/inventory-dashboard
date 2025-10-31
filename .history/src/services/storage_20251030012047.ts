// src/services/storage.ts

export function getFromStorage(key: string) {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
  
    try {
      return JSON.parse(raw);
    } catch {
      console.error(`Failed to parse localStorage item for key: ${key}`);
      return null;
    }
  }
  
  export function saveToStorage(key: string, data: any) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Failed to save localStorage item for key: ${key}`, error);
    }
  }
  
  export function removeFromStorage(key: string) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Failed to remove localStorage item for key: ${key}`, error);
    }
  }