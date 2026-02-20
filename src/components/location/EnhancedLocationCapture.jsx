import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { MapPin, Loader2, Navigation, Wifi, WifiOff, CheckCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

export default function EnhancedLocationCapture({ onLocationCapture, label, initialLat, initialLong }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState(
    initialLat && initialLong ? { lat: initialLat, long: initialLong, accuracy: null } : null
  );
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [accuracy, setAccuracy] = useState(null);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const captureHighAccuracyLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    setLoading(true);
    setError(null);

    // Try to get high accuracy location with timeout
    const options = {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const long = position.coords.longitude;
        const accuracy = position.coords.accuracy;
        
        setLocation({ lat, long, accuracy });
        setAccuracy(accuracy);
        
        // Store offline if no internet
        if (!isOnline) {
          const offlineData = {
            lat, 
            long, 
            accuracy,
            timestamp: new Date().toISOString(),
            offline: true
          };
          localStorage.setItem(`location_${label}_${Date.now()}`, JSON.stringify(offlineData));
        }

        // Try to get location name
        try {
          if (isOnline) {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${long}`
            );
            const data = await response.json();
            const locationName = data.display_name || `${lat.toFixed(6)}, ${long.toFixed(6)}`;
            
            onLocationCapture({ lat, long, name: locationName, accuracy });
          } else {
            onLocationCapture({ lat, long, name: `${lat.toFixed(6)}, ${long.toFixed(6)}`, accuracy, offline: true });
          }
        } catch (err) {
          onLocationCapture({ lat, long, name: `${lat.toFixed(6)}, ${long.toFixed(6)}`, accuracy });
        }
        
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
      options
    );
  };

  const getAccuracyColor = () => {
    if (!accuracy) return 'bg-[#3C3C3C]';
    if (accuracy < 10) return 'bg-green-600';
    if (accuracy < 50) return 'bg-yellow-600';
    return 'bg-orange-600';
  };

  const getAccuracyText = () => {
    if (!accuracy) return 'Unknown';
    if (accuracy < 10) return 'Excellent';
    if (accuracy < 50) return 'Good';
    return 'Fair';
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <Badge variant="outline" className={isOnline ? 'bg-green-950 text-green-400 border-green-800' : 'bg-red-950 text-red-400 border-red-800'}>
          {isOnline ? <Wifi className="w-3 h-3 mr-1" /> : <WifiOff className="w-3 h-3 mr-1" />}
          {isOnline ? 'Online' : 'Offline Mode'}
        </Badge>
        {accuracy && (
          <Badge variant="outline" className={`${getAccuracyColor()} text-white border-transparent`}>
            {getAccuracyText()}: ±{accuracy.toFixed(0)}m
          </Badge>
        )}
      </div>

      <Button
        type="button"
        onClick={captureHighAccuracyLocation}
        disabled={loading}
        className="w-full transition-all duration-300 hover:scale-105"
        style={{ 
          background: location 
            ? 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)' 
            : 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)',
          color: location ? '#F9FAFB' : '#0a0a0a',
          border: 'none'
        }}
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Getting Precise Location...
          </>
        ) : location ? (
          <>
            <CheckCircle className="w-4 h-4 mr-2" />
            Location Captured
          </>
        ) : (
          <>
            <Navigation className="w-4 h-4 mr-2" />
            Capture {label} (High Accuracy)
          </>
        )}
      </Button>

      {location && (
        <div className="p-3 rounded-lg text-sm" style={{ background: '#1a1a1a', color: '#B0B0B0' }}>
          <p className="font-medium text-[#FFD700] mb-1">{label}</p>
          <p>Lat: {location.lat.toFixed(6)}, Long: {location.long.toFixed(6)}</p>
          {location.accuracy && (
            <p className="text-xs mt-1">Accuracy: ±{location.accuracy.toFixed(0)} meters</p>
          )}
          {location.offline && (
            <p className="text-xs text-orange-400 mt-1">📴 Saved offline - will sync when online</p>
          )}
        </div>
      )}

      {error && (
        <Alert style={{ background: '#2a2a2a', border: '1px solid #B0B0B0' }}>
          <AlertDescription className="text-[#F9FAFB]">{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
