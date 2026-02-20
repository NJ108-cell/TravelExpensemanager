import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { MapPin, Loader2, Navigation } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function LocationCapture({ onLocationCapture, label, initialLat, initialLong }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState(
    initialLat && initialLong ? { lat: initialLat, long: initialLong } : null
  );

  const captureLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const long = position.coords.longitude;
        
        setLocation({ lat, long });
        
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${long}`
          );
          const data = await response.json();
          const locationName = data.display_name || `${lat.toFixed(6)}, ${long.toFixed(6)}`;
          
          onLocationCapture({ lat, long, name: locationName });
        } catch (err) {
          onLocationCapture({ lat, long, name: `${lat.toFixed(6)}, ${long.toFixed(6)}` });
        }
        
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  useEffect(() => {
    if (initialLat && initialLong) {
      setLocation({ lat: initialLat, long: initialLong });
    }
  }, [initialLat, initialLong]);

  return (
    <div className="space-y-3">
      <Button
        type="button"
        onClick={captureLocation}
        disabled={loading}
        className="w-full transition-all duration-300 hover:scale-105"
        style={{ 
          background: location 
            ? 'linear-gradient(135deg, #3C3C3C 0%, #282828 100%)' 
            : 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)',
          color: location ? '#F9FAFB' : '#131313',
          border: 'none'
        }}
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Detecting Location...
          </>
        ) : location ? (
          <>
            <MapPin className="w-4 h-4 mr-2" />
            Location Captured
          </>
        ) : (
          <>
            <Navigation className="w-4 h-4 mr-2" />
            Capture {label}
          </>
        )}
      </Button>

      {location && (
        <div className="p-3 rounded-lg text-sm" style={{ background: '#282828', color: '#B0B0B0' }}>
          <p className="font-medium text-[#FFD700] mb-1">{label}</p>
          <p>Lat: {location.lat.toFixed(6)}, Long: {location.long.toFixed(6)}</p>
        </div>
      )}

      {error && (
        <Alert style={{ background: '#3C3C3C', border: '1px solid #B0B0B0' }}>
          <AlertDescription className="text-[#F9FAFB]">{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
