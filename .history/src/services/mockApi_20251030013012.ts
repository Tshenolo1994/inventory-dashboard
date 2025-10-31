// src/services/mockApi.ts
import { getFromStorage, saveToStorage } from "./storage"

// -----------------------------
// Device type
// -----------------------------
export type Device = {
  id: string
  name: string
  ipAddress: string
  status: "online" | "offline"
  lastSeenAt: string
}

// -----------------------------
// Local storage key
// -----------------------------
const STORAGE_KEY = "devices"

// -----------------------------
// Helper: Simulate latency
// -----------------------------
function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// -----------------------------
// Seed sample data on first load
// -----------------------------
function ensureSeedData() {
  const existing = getFromStorage(STORAGE_KEY)
  if (!existing) {
    const sample = [
      {
        id: crypto.randomUUID(),
        name: "Core Router",
        ipAddress: "192.168.1.1",
        status: "online",
        lastSeenAt: new Date().toISOString(),
      },
      {
        id: crypto.randomUUID(),
        name: "Firewall",
        ipAddress: "10.0.0.1",
        status: "offline",
        lastSeenAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 min ago
      },
      {
        id: crypto.randomUUID(),
        name: "API Gateway",
        ipAddress: "203.0.113.53",
        status: "online",
        lastSeenAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 min ago
      },
    ]
    saveToStorage(STORAGE_KEY, sample)
  }
}
ensureSeedData()

// -----------------------------
// API Simulation (REST style)
// -----------------------------

export async function getDevices(): Promise<Device[]> {
  await delay(400)
  return getFromStorage(STORAGE_KEY) || []
}

export async function createDevice(data: Omit<Device, "id" | "lastSeenAt">): Promise<Device> {
  await delay(400)
  const devices: Device[] = getFromStorage(STORAGE_KEY) || []

  const newDevice: Device = {
    id: crypto.randomUUID(),
    ...data,
    lastSeenAt: new Date().toISOString(),
  }

  devices.push(newDevice)
  saveToStorage(STORAGE_KEY, devices)
  return newDevice
}

export async function updateDevice(id: string, updates: Partial<Device>): Promise<Device | null> {
  await delay(400)
  const devices: Device[] = getFromStorage(STORAGE_KEY) || []
  const index = devices.findIndex(d => d.id === id)
  if (index === -1) return null

  const updated = { ...devices[index], ...updates }
  devices[index] = updated
  saveToStorage(STORAGE_KEY, devices)
  return updated
}

export async function deleteDevice(id: string): Promise<boolean> {
  await delay(400)
  const devices: Device[] = getFromStorage(STORAGE_KEY) || []
  const filtered = devices.filter(d => d.id !== id)
  saveToStorage(STORAGE_KEY, filtered)
  return filtered.length < devices.length
}