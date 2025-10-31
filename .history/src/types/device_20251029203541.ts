export type DeviceStatus = "online" | "offline";

export interface Device {
  id: string;              // uuid
  name: string;            // required
  ipAddress: string;       // IPv4 dotted-quad; unique
  status: DeviceStatus;
  lastSeenAt: string;      // ISO timestamp

  ipType?: "private" | "public" | "cgnat";
}

export interface ApiError {
  code: string;           
  message: string;
  details?: Record<string, unknown>;
}
