import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { fetchVehiclePositions, getRouteInfo } from '../services/gtfsService';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom bus icon
const createBusIcon = (color) => {
  return L.divIcon({
    html: `
      <div style="
        background-color: ${color};
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 5px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 16px;
      ">
        🚌
      </div>
    `,
    className: 'custom-bus-icon',
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
};

// Component to update map view
function ChangeView({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom());
    }
  }, [center, map]);
  return null;
}

const BusMap = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [selectedRoute, setSelectedRoute] = useState('ALL');
  
  // Center of Alor Setar
  const [mapCenter] = useState([6.1248, 100.3678]);

  // Fetch vehicle positions
  const loadVehicles = async () => {
    const data = await fetchVehiclePositions();
    
    if (data.success) {
      setVehicles(data.vehicles);
      setLastUpdate(data.timestamp);
      setError(null);
    } else {
      setError(data.error);
    }
    setLoading(false);
  };

  // Initial load and auto-refresh every 30 seconds
  useEffect(() => {
    loadVehicles();
    const interval = setInterval(loadVehicles, 30000); // 30 seconds
    return () => clearInterval(interval);
  }, []);

  // Filter vehicles by route
  const filteredVehicles = selectedRoute === 'ALL' 
    ? vehicles 
    : vehicles.filter(v => v.routeId === selectedRoute);

  // Get unique routes
  const availableRoutes = [...new Set(vehicles.map(v => v.routeId))].sort();

  return (
    <div style={{ width: '100%', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '20px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: '0 0 10px 0', fontSize: '24px' }}>
          🚌 BAS.MY Kota Setar - Live Tracking
        </h1>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div>
            <strong>Bas Aktif:</strong> {filteredVehicles.length}
          </div>
          {lastUpdate && (
            <div>
              <strong>Kemaskini Terakhir:</strong> {lastUpdate.toLocaleTimeString('ms-MY')}
            </div>
          )}
          <div style={{ marginLeft: 'auto' }}>
            <label htmlFor="route-select" style={{ marginRight: '10px' }}>Laluan:</label>
            <select 
              id="route-select"
              value={selectedRoute} 
              onChange={(e) => setSelectedRoute(e.target.value)}
              style={{
                padding: '8px 12px',
                borderRadius: '5px',
                border: 'none',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              <option value="ALL">Semua Laluan ({vehicles.length})</option>
              {availableRoutes.map(route => {
                const info = getRouteInfo(route);
                const count = vehicles.filter(v => v.routeId === route).length;
                return (
                  <option key={route} value={route}>
                    {route} - {info.name} ({count})
                  </option>
                );
              })}
            </select>
          </div>
        </div>
      </div>

      {/* Status Messages */}
      {loading && (
        <div style={{
          padding: '20px',
          textAlign: 'center',
          background: '#f0f8ff',
          borderBottom: '1px solid #ddd'
        }}>
          Memuatkan data... ⏳
        </div>
      )}
      
      {error && (
        <div style={{
          padding: '20px',
          textAlign: 'center',
          background: '#fff3cd',
          borderBottom: '1px solid #ffc107',
          color: '#856404'
        }}>
          ⚠️ Ralat: {error}
        </div>
      )}

      {/* Map */}
      <MapContainer
        center={mapCenter}
        zoom={12}
        style={{ flex: 1, width: '100%' }}
        zoomControl={true}
      >
        <ChangeView center={mapCenter} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {filteredVehicles.map((vehicle) => {
          const routeInfo = getRouteInfo(vehicle.routeId);
          return (
            <Marker
              key={vehicle.id}
              position={[vehicle.latitude, vehicle.longitude]}
              icon={createBusIcon(routeInfo.color)}
            >
              <Popup>
                <div style={{ minWidth: '200px' }}>
                  <h3 style={{ 
                    margin: '0 0 10px 0', 
                    color: routeInfo.color,
                    borderBottom: `2px solid ${routeInfo.color}`,
                    paddingBottom: '5px'
                  }}>
                    Laluan {vehicle.routeId}
                  </h3>
                  <p style={{ margin: '5px 0', fontSize: '13px' }}>
                    <strong>{routeInfo.name}</strong>
                  </p>
                  <hr style={{ margin: '10px 0', border: 'none', borderTop: '1px solid #eee' }} />
                  <div style={{ fontSize: '12px' }}>
                    <p style={{ margin: '3px 0' }}>
                      <strong>ID Kenderaan:</strong> {vehicle.vehicleId}
                    </p>
                    {vehicle.licensePlate && (
                      <p style={{ margin: '3px 0' }}>
                        <strong>No. Plat:</strong> {vehicle.licensePlate}
                      </p>
                    )}
                    <p style={{ margin: '3px 0' }}>
                      <strong>Kelajuan:</strong> {Math.round(vehicle.speed * 3.6)} km/j
                    </p>
                    <p style={{ margin: '3px 0' }}>
                      <strong>Lokasi:</strong> {vehicle.latitude.toFixed(6)}, {vehicle.longitude.toFixed(6)}
                    </p>
                    <p style={{ margin: '3px 0', color: '#666' }}>
                      <strong>Dikemaskini:</strong> {vehicle.timestamp.toLocaleTimeString('ms-MY')}
                    </p>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Footer */}
      <div style={{
        background: '#f8f9fa',
        padding: '10px 20px',
        borderTop: '1px solid #ddd',
        fontSize: '12px',
        color: '#666',
        textAlign: 'center'
      }}>
        Data daripada <a href="https://developer.data.gov.my" target="_blank" rel="noopener noreferrer">
          data.gov.my GTFS Realtime API
        </a> • Dikemaskini setiap 30 saat
      </div>
    </div>
  );
};

export default BusMap;
