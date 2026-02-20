import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const originIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const destinationIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export default function MapView({ trip }) {
  const mapRef = useRef();

  const origin = [trip.origin_lat, trip.origin_long];
  const destination = [trip.destination_lat, trip.destination_long];
  const center = [
    (trip.origin_lat + trip.destination_lat) / 2,
    (trip.origin_long + trip.destination_long) / 2
  ];

  useEffect(() => {
    if (mapRef.current) {
      const bounds = L.latLngBounds([origin, destination]);
      mapRef.current.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [trip]);

  return (
    <div className="rounded-xl overflow-hidden border-2" style={{ borderColor: '#FFD700', height: '400px' }}>
      <MapContainer
        center={center}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        <Marker position={origin} icon={originIcon}>
          <Popup>
            <div className="font-semibold">Origin</div>
            <div className="text-sm">{trip.origin_name || 'Starting point'}</div>
          </Popup>
        </Marker>
        
        <Marker position={destination} icon={destinationIcon}>
          <Popup>
            <div className="font-semibold">Destination</div>
            <div className="text-sm">{trip.destination_name || 'End point'}</div>
          </Popup>
        </Marker>
        
        <Polyline 
          positions={[origin, destination]} 
          color="#FFD700"
          weight={3}
          opacity={0.8}
        />
      </MapContainer>
    </div>
  );
}