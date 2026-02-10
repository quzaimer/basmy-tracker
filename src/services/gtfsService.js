import GtfsRealtimeBindings from 'gtfs-realtime-bindings';

const API_URL = 'https://api.data.gov.my/gtfs-realtime/vehicle-position/mybas-alor-setar';

/**
 * Fetch real-time vehicle positions for BAS.MY Alor Setar
 * Updates every 30 seconds as per API documentation
 */
export const fetchVehiclePositions = async () => {
  try {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const buffer = await response.arrayBuffer();
    const feed = GtfsRealtimeBindings.transit_realtime.FeedMessage.decode(
      new Uint8Array(buffer)
    );

    // Parse and transform the data
    const vehicles = feed.entity
      .filter(entity => entity.vehicle && entity.vehicle.position)
      .map(entity => {
        const vehicle = entity.vehicle;
        return {
          id: entity.id,
          vehicleId: vehicle.vehicle?.id || 'Unknown',
          routeId: vehicle.trip?.routeId || 'Unknown',
          tripId: vehicle.trip?.tripId || null,
          latitude: vehicle.position.latitude,
          longitude: vehicle.position.longitude,
          bearing: vehicle.position.bearing || 0,
          speed: vehicle.position.speed || 0,
          timestamp: vehicle.timestamp?.low 
            ? new Date(vehicle.timestamp.low * 1000) 
            : new Date(),
          label: vehicle.vehicle?.label || null,
          licensePlate: vehicle.vehicle?.licensePlate || null
        };
      });

    return {
      success: true,
      vehicles,
      timestamp: new Date(),
      count: vehicles.length
    };
  } catch (error) {
    console.error('Error fetching vehicle positions:', error);
    return {
      success: false,
      error: error.message,
      vehicles: [],
      timestamp: new Date(),
      count: 0
    };
  }
};

/**
 * Get route information based on route ID
 * Route mapping for BAS.MY Kota Setar
 */
export const getRouteInfo = (routeId) => {
  const routes = {
    'K10': { name: 'Shahab Perdana - Kuala Kedah', color: '#FF5733' },
    'K20': { name: 'Shahab Perdana - Jitra', color: '#33FF57' },
    'K30': { name: 'Shahab Perdana - Kuala Nerang', color: '#3357FF' },
    'K40': { name: 'Shahab Perdana - Pendang via Simpang Empat', color: '#FF33F5' },
    'K41': { name: 'Shahab Perdana - Pendang via Kota Sarang Semut', color: '#F5FF33' },
    'K50': { name: 'Shahab Perdana - Sungai Petani', color: '#33FFF5' },
    'K51': { name: 'Sungai Petani - Tanjung Dawai', color: '#FF8C33' },
    'K52': { name: 'Sungai Petani - Pantai Merdeka', color: '#8C33FF' },
    'K60': { name: 'Sungai Petani - Taman Bandar Baru', color: '#33FF8C' },
    'K61': { name: 'Sungai Petani - Taman Kelisa', color: '#FF3333' },
    'K62': { name: 'Sungai Petani - Taman Ria Jaya / Taman Batik', color: '#3333FF' },
    'K63': { name: 'Sungai Petani - Bandar Perdana', color: '#FFFF33' },
    'K100': { name: 'Loop - Alor Setar Feeder', color: '#FF33FF' }
  };

  return routes[routeId] || { name: routeId, color: '#666666' };
};
