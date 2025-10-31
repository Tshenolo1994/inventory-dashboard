// src/services/mockApi.ts
import { getFromStorage, saveToStorage } from "./storage";
import type { Device } from "../types/device";
import type { User, AuthResponse, ApiError } from "../types/user";

/* =========================
 * Types
 * ========================= */
export type DeviceStatus = "online" | "offline";
export type IpClass = "Private" | "Public" | "CGNAT" | "Invalid";

export type DeviceListParams = {
  page?: number;
  pageSize?: number;
  search?: string;                     // name or ipAddress
  status?: DeviceStatus | "all";
  ipClass?: IpClass | "all";
  sortBy?: "name" | "lastSeenAt";
  sortDir?: "asc" | "desc";
};

export type DeviceListResult = {
  items: Device[];
  total: number;
  page: number;
  pageSize: number;
};

/* =========================
 * Storage keys
 * ========================= */
const DEVICES_KEY = "devices";
const USERS_KEY = "users";
const AUTH_KEY = "auth_token";

/* =========================
 * Utilities
 * ========================= */
function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

function randomIp() {
  return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(
    Math.random() * 255
  )}.${Math.floor(Math.random() * 255)}`;
}

function isValidIPv4(ip: string): boolean {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return false;
  return parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) >= 0 && Number(p) <= 255);
}

export function classifyIPv4(ip: string): IpClass {
  if (!isValidIPv4(ip)) return "Invalid";
  const [a, b] = ip.split(".").map(Number);
  if (a === 10) return "Private";
  if (a === 172 && b >= 16 && b <= 31) return "Private";
  if (a === 192 && b === 168) return "Private";
  if (a === 100 && b >= 64 && b <= 127) return "CGNAT";
  return "Public";
}

function fail(code: string, message: string, details?: Record<string, unknown>): never {
  const err: ApiError = { code, message, details };
  // Throwing an object that matches ApiError; caller should catch and read .code/.message
  throw err as unknown as Error;
}

/* =========================
 * Seed data
 * ========================= */
function generateSampleDevices(count = 15): Device[] {
  const fixed: Device[] = [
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
  ];
  while (fixed.length < count) {
    fixed.push({
      id: crypto.randomUUID(),
      name: `Virtual Node ${fixed.length + 1}`,
      ipAddress: randomIp(),
      status: Math.random() > 0.3 ? "online" : "offline",
      lastSeenAt: new Date(Date.now() - Math.floor(Math.random() * 1000 * 60 * 120)).toISOString(),
    });
  }
  return fixed.slice(0, count);
}

function ensureSeedData() {
  const devices = (getFromStorage(DEVICES_KEY) as Device[] | null) ?? null;
  if (!devices) {
    saveToStorage(DEVICES_KEY, generateSampleDevices(15));
  }
  const users = (getFromStorage(USERS_KEY) as User[] | null) ?? null;
  if (!users) {
    const demo: User[] = [
      {
        id: crypto.randomUUID(),
        name: "Ops Admin",
        email: "ops@example.com",
        role: "admin",
        avatarUrl: "",
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
      },
    ];
    saveToStorage(USERS_KEY, demo);
  }
}
ensureSeedData();

/* =========================
 * Devices API
 * ========================= */

/** Dev helper: reset to exactly 15 devices */
export async function reseedDevices(): Promise<Device[]> {
  saveToStorage(DEVICES_KEY, generateSampleDevices(15));
  await delay(200);
  return (getFromStorage(DEVICES_KEY) as Device[] | null) ?? [];
}

/** GET /devices (pagination + filters + sort) */
export async function getDevices(params: DeviceListParams = {}): Promise<DeviceListResult> {
  const {
    page = 1,
    pageSize = 10,
    search = "",
    status = "all",
    ipClass = "all",
    sortBy = "lastSeenAt",
    sortDir = "desc",
  } = params;

  await delay(400);

  let data = (getFromStorage(DEVICES_KEY) as Device[] | null) ?? [];

  // search
  const q = search.trim().toLowerCase();
  if (q) {
    data = data.filter(
      (d) => d.name.toLowerCase().includes(q) || d.ipAddress.toLowerCase().includes(q)
    );
  }

  // status
  if (status !== "all") {
    data = data.filter((d) => d.status === status);
  }

  // ip class
  if (ipClass !== "all") {
    data = data.filter((d) => classifyIPv4(d.ipAddress) === ipClass);
  }

  // sort
  data.sort((a, b) => {
    let cmp = 0;
    if (sortBy === "name") {
      cmp = a.name.localeCompare(b.name);
    } else {
      cmp = new Date(a.lastSeenAt).getTime() - new Date(b.lastSeenAt).getTime();
    }
    return sortDir === "asc" ? cmp : -cmp;
  });

  const total = data.length;
  const start = (page - 1) * pageSize;
  const items = data.slice(start, start + pageSize);

  return { items, total, page, pageSize };
}

/** POST /devices */
export async function createDevice(payload: Omit<Device, "id" | "lastSeenAt">): Promise<Device> {
  await delay(400);
  const devices = (getFromStorage(DEVICES_KEY) as Device[] | null) ?? [];

  if (!payload.name?.trim()) fail("VALIDATION", "Name is required");
  if (!isValidIPv4(payload.ipAddress)) fail("VALIDATION", "ipAddress must be a valid IPv4 dotted-quad");
  if (devices.some((d) => d.ipAddress === payload.ipAddress)) {
    fail("CONFLICT", "IP address must be unique", { ipAddress: payload.ipAddress });
  }

  const newDevice: Device = {
    id: crypto.randomUUID(),
    ...payload,
    lastSeenAt: new Date().toISOString(),
  };

  devices.push(newDevice);
  saveToStorage(DEVICES_KEY, devices);
  return newDevice;
}

/** PUT /devices/:id */
export async function updateDevice(id: string, updates: Partial<Device>): Promise<Device | null> {
  await delay(400);
  const devices = (getFromStorage(DEVICES_KEY) as Device[] | null) ?? [];
  const index = devices.findIndex((d) => d.id === id);
  if (index === -1) return null;

  if (updates.name !== undefined && !updates.name.trim()) {
    fail("VALIDATION", "Name is required");
  }
  if (updates.ipAddress !== undefined) {
    if (!isValidIPv4(updates.ipAddress)) {
      fail("VALIDATION", "ipAddress must be a valid IPv4 dotted-quad");
    }
    if (
      updates.ipAddress !== devices[index].ipAddress &&
      devices.some((d) => d.ipAddress === updates.ipAddress)
    ) {
      fail("CONFLICT", "IP address must be unique", { ipAddress: updates.ipAddress });
    }
  }

  const updated: Device = { ...devices[index], ...updates };
  devices[index] = updated;
  saveToStorage(DEVICES_KEY, devices);
  return updated;
}

/** DELETE /devices/:id */
export async function deleteDevice(id: string): Promise<boolean> {
  await delay(400);
  const devices = (getFromStorage(DEVICES_KEY) as Device[] | null) ?? [];
  const filtered = devices.filter((d) => d.id !== id);
  saveToStorage(DEVICES_KEY, filtered);
  return filtered.length < devices.length;
}

/* =========================
 * Users / Auth (minimal)
 * ========================= */
export async function listUsers(): Promise<User[]> {
  await delay(200);
  return (getFromStorage(USERS_KEY) as User[] | null) ?? [];
}

export async function getCurrentUser(): Promise<User | null> {
  await delay(200);
  const users = (getFromStorage(USERS_KEY) as User[] | null) ?? [];
  return users[0] ?? null;
}

export async function login(email: string): Promise<AuthResponse> {
  await delay(300);
  let users = (getFromStorage(USERS_KEY) as User[] | null) ?? [];
  let user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    user = {
      id: crypto.randomUUID(),
      name: email.split("@")[0],
      email,
      role: "viewer",
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    };
    users = [user, ...users];
    saveToStorage(USERS_KEY, users);
  } else {
    user.lastLoginAt = new Date().toISOString();
    saveToStorage(USERS_KEY, users);
  }

  const token = `demo-${crypto.randomUUID()}`;
  saveToStorage(AUTH_KEY, token);
  return { token, user };
}

export async function logout(): Promise<void> {
  await delay(100);
  saveToStorage(AUTH_KEY, "");
}