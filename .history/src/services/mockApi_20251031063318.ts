import { getFromStorage, saveToStorage } from "./storage";

export type Device = {
  id: string;
  name: string;
  ipAddress: string;
  status: "online" | "offline";
  lastSeenAt: string;
};

const STORAGE_KEY = "devices";

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomIp() {
  return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(
    Math.random() * 255
  )}.${Math.floor(Math.random() * 255)}`;
}

function generateSampleDevices(): Device[] {
  return [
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
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      name: "API Gateway",
      ipAddress: "203.0.113.53",
      status: "online",
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      name: "DNS Server",
      ipAddress: "198.51.100.22",
      status: "online",
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      name: "Switch A1",
      ipAddress: "192.168.1.10",
      status: "online",
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      name: "Switch A2",
      ipAddress: "192.168.1.11",
      status: "offline",
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 80).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      name: "Office Printer 1",
      ipAddress: "10.0.0.15",
      status: "online",
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 4).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      name: "Office Printer 2",
      ipAddress: "10.0.0.16",
      status: "offline",
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      name: "Laptop - Admin",
      ipAddress: "172.16.0.45",
      status: "online",
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 6).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      name: "Laptop - Engineering",
      ipAddress: "172.16.0.46",
      status: "online",
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      name: "IoT Hub",
      ipAddress: "100.64.2.5",
      status: "offline",
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      name: "NAS Storage",
      ipAddress: "192.168.1.50",
      status: "online",
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      name: "CCTV Gateway",
      ipAddress: "100.64.1.20",
      status: "online",
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 3).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      name: "Virtual Node 1",
      ipAddress: randomIp(),
      status: "offline",
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      name: "Smart Light Controller",
      ipAddress: randomIp(),
      status: "online",
      lastSeenAt: new Date(Date.now() - 1000 * 60 * 1).toISOString(),
    },
  ];
}

function ensureSeedData() {
  const existing = getFromStorage<Device[]>(STORAGE_KEY);
  if (!existing) {
    saveToStorage(STORAGE_KEY, generateSampleDevices());
  }
}
ensureSeedData();

/** 🔁 Dev helper: wipe and restore the original 15 mock devices */
export async function reseedDevices(): Promise<Device[]> {
  saveToStorage(STORAGE_KEY, generateSampleDevices());
  await delay(200);
  return getFromStorage<Device[]>(STORAGE_KEY) || [];
}

// -----------------------------
// REST-style API simulation
// -----------------------------
export async function getDevices(): Promise<Device[]> {
  await delay(400);
  return getFromStorage<Device[]>(STORAGE_KEY) || [];
}

export async function createDevice(
  data: Omit<Device, "id" | "lastSeenAt">
): Promise<Device> {
  await delay(400);
  const devices: Device[] = getFromStorage(STORAGE_KEY) || [];

  const newDevice: Device = {
    id: crypto.randomUUID(),
    ...data,
    lastSeenAt: new Date().toISOString(),
  };

  devices.push(newDevice);
  saveToStorage(STORAGE_KEY, devices);
  return newDevice;
}

export async function updateDevice(
  id: string,
  updates: Partial<Device>
): Promise<Device | null> {
  await delay(400);
  const devices: Device[] = getFromStorage(STORAGE_KEY) || [];
  const index = devices.findIndex((d) => d.id === id);
  if (index === -1) return null;

  const updated = { ...devices[index], ...updates };
  devices[index] = updated;
  saveToStorage(STORAGE_KEY, devices);
  return updated;
}

export async function deleteDevice(id: string): Promise<boolean> {
  await delay(400);
  const devices: Device[] = getFromStorage(STORAGE_KEY) || [];
  const filtered = devices.filter((d) => d.id !== id);
  saveToStorage(STORAGE_KEY, filtered);
  return filtered.length < devices.length;
}