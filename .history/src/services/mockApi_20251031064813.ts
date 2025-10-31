import { getFromStorage, saveToStorage } from "./storage";
import type { Device, ApiError } from "../types/device";

const STORAGE_KEY = "devices";

function delayRandom(min = 300, max = 800) {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomIp() {
  return `${Math.floor(Math.random() * 255)}.${Math.floor(
    Math.random() * 255
  )}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}

function isValidIPv4(ip: string): boolean {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return false;
  return parts.every(
    (p) => /^\d{1,3}$/.test(p) && Number(p) >= 0 && Number(p) <= 255
  );
}

function classifyIp(ip: string): "private" | "public" | "cgnat" {
  if (!isValidIPv4(ip)) return "public"; // treat invalid as public fallback for display
  const [a, b] = ip.split(".").map(Number);
  if (a === 10) return "private";
  if (a === 172 && b >= 16 && b <= 31) return "private";
  if (a === 192 && b === 168) return "private";
  if (a === 100 && b >= 64 && b <= 127) return "cgnat";
  return "public";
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
  const existing = getFromStorage(STORAGE_KEY);
  if (!existing) {
    saveToStorage(STORAGE_KEY, generateSampleDevices());
  }
}
ensureSeedData();

export async function reseedDevices(): Promise<Device[]> {
  saveToStorage(STORAGE_KEY, generateSampleDevices());
  await delayRandom(150, 300);
  const list = (getFromStorage(STORAGE_KEY) || []) as Device[];
  // derive ipType on read
  return list.map((d) => ({ ...d, ipType: classifyIp(d.ipAddress) }));
}

export async function getDevices(): Promise<Device[]> {
  await delayRandom();
  const list = (getFromStorage(STORAGE_KEY) || []) as Device[];
  return list.map((d) => ({ ...d, ipType: classifyIp(d.ipAddress) }));
}

export async function createDevice(
  data: Omit<Device, "id" | "lastSeenAt" | "ipType">
): Promise<Device> {
  await delayRandom();

  if (!data.name?.trim()) {
    throw <ApiError>{
      code: "VALIDATION",
      message: "Name is required",
      details: { field: "name" },
    };
  }
  if (!isValidIPv4(data.ipAddress)) {
    throw <ApiError>{
      code: "VALIDATION",
      message: "Invalid IPv4 address",
      details: { field: "ipAddress" },
    };
  }

  const devices = ((getFromStorage(STORAGE_KEY) as Device[]) || []) as Device[];
  if (devices.some((d) => d.ipAddress === data.ipAddress)) {
    throw <ApiError>{
      code: "CONFLICT",
      message: "A device with this IP address already exists",
      details: { field: "ipAddress" },
    };
  }

  const newDevice: Device = {
    id: crypto.randomUUID(),
    ...data,
    lastSeenAt: new Date().toISOString(),
  };

  devices.push(newDevice);
  saveToStorage(STORAGE_KEY, devices);
  return { ...newDevice, ipType: classifyIp(newDevice.ipAddress) };
}

export async function updateDevice(
  id: string,
  updates: Partial<Omit<Device, "id" | "lastSeenAt" | "ipType">> & {
    lastSeenAt?: string;
  }
): Promise<Device> {
  await delayRandom();

  const devices = ((getFromStorage(STORAGE_KEY) as Device[]) || []) as Device[];
  const index = devices.findIndex((d) => d.id === id);
  if (index === -1) {
    throw <ApiError>{ code: "NOT_FOUND", message: "Device not found" };
  }

  if (updates.name !== undefined && !updates.name.trim()) {
    throw <ApiError>{
      code: "VALIDATION",
      message: "Name cannot be empty",
      details: { field: "name" },
    };
  }
  if (updates.ipAddress !== undefined) {
    if (!isValidIPv4(updates.ipAddress)) {
      throw <ApiError>{
        code: "VALIDATION",
        message: "Invalid IPv4 address",
        details: { field: "ipAddress" },
      };
    }
    const ipTaken = devices.some(
      (d, i) => i !== index && d.ipAddress === updates.ipAddress
    );
    if (ipTaken) {
      throw <ApiError>{
        code: "CONFLICT",
        message: "A device with this IP address already exists",
        details: { field: "ipAddress" },
      };
    }
  }

  const updated: Device = { ...devices[index], ...updates };
  devices[index] = updated;
  saveToStorage(STORAGE_KEY, devices);
  return { ...updated, ipType: classifyIp(updated.ipAddress) };
}

export async function deleteDevice(id: string): Promise<boolean> {
  await delayRandom();

  const devices = ((getFromStorage(STORAGE_KEY) as Device[]) || []) as Device[];
  const before = devices.length;
  const after = devices.filter((d) => d.id !== id);
  if (after.length === before) {
    throw <ApiError>{ code: "NOT_FOUND", message: "Device not found" };
  }
  saveToStorage(STORAGE_KEY, after);
  return true;
}
