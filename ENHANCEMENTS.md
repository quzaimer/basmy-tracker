# 💡 IDEAS UNTUK ENHANCE PROJECT

Lepas dah berjaya run basic version, boleh try add features ni!

## 🎨 UI/UX Enhancements

### 1. Dark Mode Toggle
```javascript
// Add to BusMap.jsx
const [darkMode, setDarkMode] = useState(false);

// Update TileLayer URL
url={darkMode 
  ? "https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
  : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
}
```

### 2. Route Path Display
```javascript
// Install route drawing
import { Polyline } from 'react-leaflet';

// Sample route coordinates for K10
const k10Route = [
  [6.1248, 100.3678], // Shahab Perdana
  [6.1150, 100.3550], // Intermediate points
  [6.1050, 100.3400], // More points
  [6.0500, 100.2500]  // Kuala Kedah
];

// In MapContainer
<Polyline positions={k10Route} color="blue" />
```

### 3. Bus Stop Markers
```javascript
// Create bus stops data
const busStops = [
  {
    id: 1,
    name: "Terminal Shahab Perdana",
    lat: 6.1248,
    lng: 100.3678,
    routes: ["K10", "K20", "K30"]
  },
  {
    id: 2,
    name: "Hospital Sultanah Bahiyah",
    lat: 6.1100,
    lng: 100.3700,
    routes: ["K10", "K20"]
  }
  // Add more stops
];

// Create custom icon
const stopIcon = L.divIcon({
  html: '📍',
  className: 'bus-stop-icon',
  iconSize: [20, 20]
});

// Display stops
{busStops.map(stop => (
  <Marker 
    key={stop.id} 
    position={[stop.lat, stop.lng]} 
    icon={stopIcon}
  >
    <Popup>
      <strong>{stop.name}</strong><br/>
      Routes: {stop.routes.join(', ')}
    </Popup>
  </Marker>
))}
```

### 4. Search Function
```javascript
const [searchTerm, setSearchTerm] = useState('');

const handleSearch = (term) => {
  const bus = vehicles.find(v => 
    v.vehicleId.includes(term) || 
    v.routeId.includes(term)
  );
  
  if (bus) {
    // Zoom to bus location
    mapRef.current.setView([bus.latitude, bus.longitude], 16);
  }
};

// In header
<input 
  type="text"
  placeholder="Cari bas (ID atau laluan)..."
  onChange={(e) => handleSearch(e.target.value)}
/>
```

## 📊 Data Features

### 5. Historical Tracking
```javascript
const [history, setHistory] = useState({});

// Store vehicle positions over time
useEffect(() => {
  if (vehicles.length > 0) {
    const newHistory = {...history};
    vehicles.forEach(v => {
      if (!newHistory[v.id]) {
        newHistory[v.id] = [];
      }
      newHistory[v.id].push({
        lat: v.latitude,
        lng: v.longitude,
        timestamp: v.timestamp
      });
      // Keep only last 50 positions
      if (newHistory[v.id].length > 50) {
        newHistory[v.id].shift();
      }
    });
    setHistory(newHistory);
  }
}, [vehicles]);

// Display trail
import { Polyline } from 'react-leaflet';

{selectedBus && history[selectedBus] && (
  <Polyline 
    positions={history[selectedBus].map(p => [p.lat, p.lng])}
    color="red"
    weight={2}
    opacity={0.6}
  />
)}
```

### 6. ETA Calculation
```javascript
const calculateETA = (busPos, stopPos, speed) => {
  // Haversine formula for distance
  const R = 6371; // Earth radius in km
  const dLat = (stopPos.lat - busPos.lat) * Math.PI / 180;
  const dLon = (stopPos.lng - busPos.lng) * Math.PI / 180;
  
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(busPos.lat * Math.PI / 180) * 
            Math.cos(stopPos.lat * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c; // in km
  
  const timeInHours = distance / (speed * 3.6); // speed in m/s to km/h
  const minutes = Math.round(timeInHours * 60);
  
  return minutes;
};

// Display ETA
<p>ETA: {calculateETA(vehicle.position, nextStop, vehicle.speed)} minit</p>
```

### 7. Statistics Dashboard
```javascript
const BusStatistics = ({ vehicles }) => {
  const stats = {
    total: vehicles.length,
    byRoute: {},
    avgSpeed: 0
  };
  
  vehicles.forEach(v => {
    stats.byRoute[v.routeId] = (stats.byRoute[v.routeId] || 0) + 1;
    stats.avgSpeed += v.speed;
  });
  
  stats.avgSpeed = (stats.avgSpeed / vehicles.length * 3.6).toFixed(1);
  
  return (
    <div className="stats-panel">
      <h3>📊 Statistik</h3>
      <p>Jumlah Bas: {stats.total}</p>
      <p>Kelajuan Purata: {stats.avgSpeed} km/j</p>
      <h4>Mengikut Laluan:</h4>
      {Object.entries(stats.byRoute).map(([route, count]) => (
        <p key={route}>{route}: {count} bas</p>
      ))}
    </div>
  );
};
```

## 🔔 Notification Features

### 8. Nearby Bus Alert
```javascript
const [userLocation, setUserLocation] = useState(null);

// Get user location
useEffect(() => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      }
    );
  }
}, []);

// Check nearby buses
const nearbyBuses = vehicles.filter(v => {
  if (!userLocation) return false;
  const distance = calculateDistance(userLocation, {
    lat: v.latitude,
    lng: v.longitude
  });
  return distance < 0.5; // within 500m
});

// Show notification
{nearbyBuses.length > 0 && (
  <div className="alert">
    🚌 {nearbyBuses.length} bas nearby!
  </div>
)}
```

### 9. Favorite Routes
```javascript
const [favorites, setFavorites] = useState(() => {
  const saved = localStorage.getItem('favoriteRoutes');
  return saved ? JSON.parse(saved) : [];
});

const toggleFavorite = (routeId) => {
  const newFavorites = favorites.includes(routeId)
    ? favorites.filter(r => r !== routeId)
    : [...favorites, routeId];
  
  setFavorites(newFavorites);
  localStorage.setItem('favoriteRoutes', JSON.stringify(newFavorites));
};

// Display only favorites
const displayVehicles = selectedRoute === 'FAVORITES'
  ? vehicles.filter(v => favorites.includes(v.routeId))
  : filteredVehicles;
```

## 📱 Mobile Enhancements

### 10. Geolocation Button
```javascript
const LocateButton = ({ onLocate }) => {
  return (
    <button 
      onClick={onLocate}
      style={{
        position: 'absolute',
        bottom: '100px',
        right: '10px',
        zIndex: 1000,
        padding: '10px',
        borderRadius: '50%',
        background: 'white',
        border: '2px solid #ccc',
        cursor: 'pointer'
      }}
    >
      📍
    </button>
  );
};

const handleLocate = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      mapRef.current.setView([
        position.coords.latitude,
        position.coords.longitude
      ], 15);
    });
  }
};
```

### 11. Offline Support (PWA)
```javascript
// Install workbox
npm install workbox-webpack-plugin -D

// Add to vite.config.js
import { VitePWA } from 'vite-plugin-pwa'

plugins: [
  VitePWA({
    registerType: 'autoUpdate',
    workbox: {
      globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
      runtimeCaching: [
        {
          urlPattern: /^https:\/\/api\.data\.gov\.my\/.*/i,
          handler: 'NetworkFirst',
          options: {
            cacheName: 'api-cache',
            expiration: {
              maxEntries: 10,
              maxAgeSeconds: 300 // 5 minutes
            }
          }
        }
      ]
    }
  })
]
```

## 🎯 Advanced Features

### 12. Route Comparison
```javascript
const RouteComparison = ({ vehicles }) => {
  const routeData = {};
  
  vehicles.forEach(v => {
    if (!routeData[v.routeId]) {
      routeData[v.routeId] = {
        count: 0,
        avgSpeed: 0,
        speeds: []
      };
    }
    routeData[v.routeId].count++;
    routeData[v.routeId].speeds.push(v.speed * 3.6);
  });
  
  Object.keys(routeData).forEach(route => {
    const speeds = routeData[route].speeds;
    routeData[route].avgSpeed = (
      speeds.reduce((a, b) => a + b, 0) / speeds.length
    ).toFixed(1);
  });
  
  return (
    <table>
      <thead>
        <tr>
          <th>Laluan</th>
          <th>Bil. Bas</th>
          <th>Kelajuan Avg</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(routeData).map(([route, data]) => (
          <tr key={route}>
            <td>{route}</td>
            <td>{data.count}</td>
            <td>{data.avgSpeed} km/j</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
```

### 13. Heatmap Layer
```javascript
// Install leaflet.heat
npm install leaflet.heat

import 'leaflet.heat';

// Create heatmap
useEffect(() => {
  if (mapRef.current && vehicles.length > 0) {
    const heat = L.heatLayer(
      vehicles.map(v => [v.latitude, v.longitude, 0.5]),
      { radius: 25 }
    ).addTo(mapRef.current);
    
    return () => heat.remove();
  }
}, [vehicles]);
```

### 14. Schedule Integration
```javascript
// Fetch GTFS Static data for schedules
const fetchSchedule = async (routeId) => {
  const response = await fetch(
    `https://api.data.gov.my/gtfs-static/mybas-alor-setar/routes.txt`
  );
  // Parse CSV and match routes
};

// Display schedule
const ScheduleView = ({ routeId }) => {
  const [schedule, setSchedule] = useState([]);
  
  useEffect(() => {
    fetchSchedule(routeId).then(setSchedule);
  }, [routeId]);
  
  return (
    <div>
      <h3>Jadual Laluan {routeId}</h3>
      {schedule.map(trip => (
        <div key={trip.id}>
          <p>{trip.departure_time} - {trip.arrival_time}</p>
        </div>
      ))}
    </div>
  );
};
```

## 🔨 Implementation Priority

1. **Quick wins** (1-2 hours):
   - Dark mode
   - Search function
   - Favorites
   - Statistics panel

2. **Medium effort** (Half day):
   - Bus stops markers
   - Route paths
   - ETA calculation
   - Nearby alerts

3. **Advanced** (1-2 days):
   - Historical tracking
   - Schedule integration
   - PWA/Offline support
   - Heatmap

## 📚 Resources

- Leaflet Docs: https://leafletjs.com/reference.html
- React Leaflet: https://react-leaflet.js.org/
- GTFS Reference: https://gtfs.org/
- Vite Docs: https://vitejs.dev/

---

Start simple, add features gradually! 🚀
