import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix default marker icon issue in Leaflet + Vite
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const customIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [28, 44],
  iconAnchor: [14, 44],
  popupAnchor: [0, -40],
});

export default function MapView({ geometry, locationTitle }) {
  // GeoJSON coordinates format: [longitude, latitude]
  // Leaflet format: [latitude, longitude]
  const coordinates = geometry?.coordinates && geometry.coordinates.length === 2 && (geometry.coordinates[0] !== 0 || geometry.coordinates[1] !== 0)
    ? [geometry.coordinates[1], geometry.coordinates[0]]
    : [28.6139, 77.2090]; // Fallback to Delhi

  return (
    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-md border border-slate-200">
      <MapContainer
        center={coordinates}
        zoom={11}
        scrollWheelZoom={true}
        dragging={true}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={coordinates} icon={customIcon}>
          <Popup>
            <div className="font-bold text-sm text-slate-900 p-1">
              📍 {locationTitle || 'Exact Property Location'}
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
