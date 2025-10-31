export type DeviceStatus = "online" | "offline";

export interface Device {
  id: string;              // uuid
  name: string;            // required
  ipAddress: string;       // IPv4 dotted-quad; unique
  status: DeviceStatus;
  lastSeenAt: string;      // ISO timestamp
  // derived at runtime (don’t persist if you don’t want):
  ipType?: "private" | "public" | "cgnat";
}

export interface ApiError {
  code: string;            // e.g., "VALIDATION_ERROR", "NOT_FOUND"
  message: string;
  details?: Record<string, unknown>;
}
