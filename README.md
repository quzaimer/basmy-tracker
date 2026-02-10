# 🚌 BAS.MY Kota Setar - Real-Time Bus Tracker

Aplikasi web untuk tracking kedudukan bas BAS.MY Kota Setar secara real-time menggunakan GTFS Realtime API dari data.gov.my.

## ✨ Features

- 🗺️ **Real-time tracking** - Lihat kedudukan semua bas secara langsung di peta
- 🔄 **Auto-refresh** - Data dikemaskini setiap 30 saat secara automatik
- 🎨 **Colour-coded routes** - Setiap laluan ada warna berbeza untuk mudah dikenal pasti
- 🔍 **Route filtering** - Filter bas mengikut laluan tertentu
- 📍 **Detailed information** - Klik pada bas untuk lihat maklumat lengkap
- 📱 **Responsive design** - Berfungsi di desktop dan mobile

## 🚀 Cara Setup & Run

### Prasyarat

Pastikan anda ada **Node.js** (versi 16 atau lebih tinggi) installed di komputer anda.
- Download dari: https://nodejs.org/

### Langkah-langkah

1. **Extract atau clone project ini**

2. **Buka terminal/command prompt** di folder project

3. **Install dependencies:**
```bash
npm install
```

4. **Run development server:**
```bash
npm run dev
```

5. **Buka browser** dan pergi ke:
```
http://localhost:5173
```

Anda sepatutnya nampak peta dengan bas-bas yang bergerak secara real-time! 🎉

## 📁 Project Structure

```
basmy-tracker/
├── src/
│   ├── components/
│   │   └── BusMap.jsx          # Main map component
│   ├── services/
│   │   └── gtfsService.js      # GTFS API integration
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── index.html                  # HTML template
├── vite.config.js              # Vite configuration
└── package.json                # Dependencies
```

## 🔧 Teknologi Yang Digunakan

- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **React-Leaflet** - Interactive maps
- **Leaflet** - Map library
- **gtfs-realtime-bindings** - Parse GTFS Realtime data
- **Axios** - HTTP client

## 📊 Data Source

Data real-time daripada:
- **API**: https://api.data.gov.my/gtfs-realtime/vehicle-position/mybas-alor-setar
- **Documentation**: https://developer.data.gov.my/realtime-api/gtfs-realtime
- **Format**: GTFS Realtime Protocol Buffers
- **Update frequency**: Setiap 30 saat

## 🚌 Laluan BAS.MY Kota Setar

Project ini menyokong semua 13 laluan:
- **K10** - Shahab Perdana - Kuala Kedah
- **K20** - Shahab Perdana - Jitra
- **K30** - Shahab Perdana - Kuala Nerang
- **K40** - Shahab Perdana - Pendang via Simpang Empat
- **K41** - Shahab Perdana - Pendang via Kota Sarang Semut
- **K50** - Shahab Perdana - Sungai Petani
- **K51** - Sungai Petani - Tanjung Dawai
- **K52** - Sungai Petani - Pantai Merdeka
- **K60** - Sungai Petani - Taman Bandar Baru
- **K61** - Sungai Petani - Taman Kelisa
- **K62** - Sungai Petani - Taman Ria Jaya / Taman Batik
- **K63** - Sungai Petani - Bandar Perdana
- **K100** - Loop - Alor Setar Feeder

## 🎨 Customization Ideas

Anda boleh tambah features ini:

### 1. Bus Stop Markers
```javascript
// Tambah markers untuk bus stops
const busStops = [
  { name: "Shahab Perdana", lat: 6.1248, lng: 100.3678 },
  // ... tambah lagi
];
```

### 2. Route Lines
```javascript
// Tambah polyline untuk laluan bas
import { Polyline } from 'react-leaflet';
```

### 3. ETA Calculation
```javascript
// Calculate estimated time of arrival
const calculateETA = (busPosition, stopPosition, speed) => {
  // Implementation
};
```

### 4. Search Function
```javascript
// Search bus by route or vehicle ID
const [searchTerm, setSearchTerm] = useState('');
```

### 5. Historical Data
```javascript
// Store and display historical tracking data
const [history, setHistory] = useState([]);
```

## 🚀 Deployment

### Deploy ke Netlify (FREE)

1. Push code ke GitHub
2. Pergi ke https://netlify.com
3. Connect repository
4. Deploy!

### Deploy ke Vercel (FREE)

1. Push code ke GitHub
2. Pergi ke https://vercel.com
3. Import project
4. Deploy!

### Deploy ke GitHub Pages

```bash
npm run build
# Upload folder 'dist' ke GitHub Pages
```

## 📝 Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## ⚠️ Troubleshooting

### CORS Error
Jika ada CORS error, pastikan:
- API endpoint betul
- Gunakan proxy dalam development (sudah configured dalam vite.config.js)

### Map tidak muncul
- Pastikan Leaflet CSS diimport
- Check browser console untuk errors

### Tiada data bas
- Check API status di https://api.data.gov.my
- Mungkin semua bas sedang tidak beroperasi (check masa operasi)

## 📖 API Documentation

Untuk maklumat lanjut tentang GTFS Realtime API:
- https://developer.data.gov.my/realtime-api/gtfs-realtime
- https://gtfs.org/realtime/

## 🤝 Contributing

Nak improve project ini? Silakan!
1. Fork repo
2. Buat changes
3. Submit pull request

## 📄 License

MIT License - Free to use and modify

## 👨‍💻 Developer Notes

### Understanding GTFS Realtime Data Structure

```javascript
// Vehicle entity structure:
{
  id: "unique-id",
  vehicle: {
    trip: {
      tripId: "trip-123",
      routeId: "K10"
    },
    vehicle: {
      id: "vehicle-456",
      label: "Bus 1",
      licensePlate: "ABC1234"
    },
    position: {
      latitude: 6.1248,
      longitude: 100.3678,
      bearing: 90,
      speed: 10.5
    },
    timestamp: 1234567890
  }
}
```

### Performance Tips

- Data difetch setiap 30 saat (sesuai dengan update frequency API)
- React re-renders hanya bila data berubah
- Map markers diupdate efficiently dengan keys
- Leaflet handle rendering optimization

## 🌟 Acknowledgments

- **Data.gov.my** - Untuk GTFS Realtime API
- **BAS.MY** - Bus service provider
- **OpenStreetMap** - Map tiles
- **Leaflet** - Mapping library

---

Dibuat dengan ❤️ untuk rakyat Malaysia

**Website Reference:** https://bas.my/basmykotasetar.php
**API Reference:** https://developer.data.gov.my/realtime-api/gtfs-realtime
