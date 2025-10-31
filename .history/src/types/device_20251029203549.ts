export type DeviceStatus = "online" | "offline";

export interface Device {
  id: string;             
  name: string;          
  ipAddress: string;      
  status: DeviceStatus;
  lastSeenAt: string;      // ISO timestamp

  ipType?: "private" | "public" | "cgnat";
}

export interface ApiError {
  code: string;           
  message: string;
  details?: Record<string, unknown>;
}
