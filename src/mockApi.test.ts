import { 
  getDevices, 
  getDevice, 
  addDevice, 
  updateDevice, 
  deleteDevice 
} from './mockApi';

describe('mockApi', () => {
  test('getDevices returns paginated device list', async () => {
    const result = await getDevices();
    expect(result).toHaveProperty('items');
    expect(result).toHaveProperty('total');
    expect(Array.isArray(result.items)).toBe(true);
  });

  test('getDevice returns a single device by id', async () => {
    const devices = await getDevices();
    const firstId = devices.items[0]?.id;
    if (!firstId) return;
    
    const device = await getDevice(firstId);
    expect(device).toHaveProperty('id');
    expect(device?.id).toBe(firstId);
  });

  test('addDevice creates a new device', async () => {
    const newDevice = await addDevice({
      name: 'Test Router',
      type: 'router',
      ip: '192.168.1.100',
      status: 'online'
    });
    
    expect(newDevice).toHaveProperty('id');
    expect(newDevice.name).toBe('Test Router');
    expect(newDevice.status).toBe('online');
  });

  test('deleteDevice removes an existing device', async () => {
    const devices = await getDevices();
    const idToDelete = devices.items[0]?.id;
    if (!idToDelete) return;
    
    const success = await deleteDevice(idToDelete);
    expect(success).toBe(true);
  });
});
