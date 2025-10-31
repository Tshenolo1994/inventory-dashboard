# Network Device Inventory Dashboard

A small internal dashboard for managing and monitoring network-connected devices.  
Built with **React + TypeScript + Material UI (MUI)**.  
Simulates a RESTful backend using localStorage for persistence.

## 🚀 Features

- Typed mock REST API (`getDevices`, `createDevice`, `updateDevice`, `deleteDevice`)
- LocalStorage persistence (data survives reloads)
- Material UI responsive shell (Navbar + Sidebar + dark mode)
- Device table with:
  - Pagination and search
  - IP class badges (Private / Public / CGNAT)
  - CRUD dialogs with validation
  - Snackbar success/error messages
- Stats overview cards
- Jest tests for IP classification and CRUD operations

## 🧱 Tech Stack

- **React 18**
- **TypeScript**
- **Material UI (MUI)**
- **Vite**
- **Jest + ts-jest** for testing

## 📦 Installation
```bash
git clone <your-repo-url>
cd network-device-dashboard
npm install
```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```
The app will be available at `http://localhost:5173`

### Production Build
```bash
npm run build
npm run preview
```

## 🧪 Testing

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm test -- --watch
```

### Run tests with coverage
```bash
npm test -- --coverage
```

## 📁 Project Structure
```
network-device-dashboard/
├── src/
│   ├── components/
│   │   ├── DeviceTable.tsx      # Main device listing with CRUD
│   │   ├── Navbar.tsx            # Top navigation bar
│   │   ├── Sidebar.tsx           # Side navigation menu
│   │   └── StatsCards.tsx        # Dashboard statistics
│   ├── mockApi.ts                # Mock API with localStorage
│   ├── mockApi.test.ts           # API tests
│   ├── App.tsx                   # Main app component
│   └── main.tsx                  # Entry point
├── jest.config.js                # Jest configuration
├── tsconfig.json                 # TypeScript configuration
├── vite.config.ts                # Vite configuration
└── package.json
```

## 🔧 Key Components

### Mock API (`src/mockApi.ts`)
Simulates a REST API with the following functions:
- `getDevices(page?, limit?, search?)` - Fetch paginated device list
- `getDevice(id)` - Fetch single device
- `addDevice(device)` - Create new device
- `updateDevice(id, device)` - Update existing device
- `deleteDevice(id)` - Delete device

### IP Classification
The dashboard automatically classifies IP addresses:
- **Private** - RFC 1918 addresses (10.x.x.x, 172.16-31.x.x, 192.168.x.x)
- **CGNAT** - Carrier-grade NAT (100.64.x.x - 100.127.x.x)
- **Public** - All other addresses

## 🎨 Customization

### Dark Mode
Toggle dark mode using the switch in the navbar.

### Add New Device Types
Edit the device type dropdown in `DeviceTable.tsx`:
```typescript
const deviceTypes = ['router', 'switch', 'server', 'workstation', 'printer'];
```

### Modify Stats Cards
Update the stats calculation in `StatsCards.tsx` to add new metrics.

## 📝 API Data Model
```typescript
interface Device {
  id: string;
  name: string;
  type: 'router' | 'switch' | 'server' | 'workstation' | 'printer';
  ip: string;
  status: 'online' | 'offline' | 'maintenance';
  location?: string;
  lastSeen?: string;
}
```

## 🐛 Troubleshooting

### Tests failing with module errors
Make sure jest.config.js has the correct preset:
```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
};
```

### Vite not starting
Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Data not persisting
Check browser localStorage permissions and ensure you're not in private/incognito mode.

## 🚀 Future Enhancements

- [ ] Add device health monitoring
- [ ] Implement real-time status updates
- [ ] Add network topology visualization
- [ ] Export device list to CSV
- [ ] Add user authentication
- [ ] Implement role-based access control
- [ ] Add audit logging

## 📄 License

MIT

## 👥 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- Material UI team for the excellent component library
- React team for the amazing framework
- Vite team for the blazing fast build tool
