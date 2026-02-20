import React, { useState, useEffect } from 'react';
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Wifi, WifiOff, Upload } from "lucide-react";

export default function OfflineStorage({ onSync }) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [offlineTrips, setOfflineTrips] = useState([]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Load offline trips from localStorage
    const stored = localStorage.getItem('offline_trips');
    if (stored) {
      setOfflineTrips(JSON.parse(stored));
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const syncOfflineTrips = async () => {
    if (offlineTrips.length === 0) return;

    try {
      for (const trip of offlineTrips) {
        await onSync(trip);
      }
      localStorage.removeItem('offline_trips');
      setOfflineTrips([]);
    } catch (error) {
      console.error('Failed to sync offline trips:', error);
    }
  };

  return (
    <>
      <Alert 
        className={`border-[#2a2a2a] ${isOnline ? 'bg-[#1a1a1a]' : 'bg-[#2a1a1a]'}`}
      >
        <div className="flex items-center gap-2">
          {isOnline ? (
            <Wifi className="w-4 h-4 text-green-500" />
          ) : (
            <WifiOff className="w-4 h-4 text-orange-500" />
          )}
          <AlertDescription className="text-[#F9FAFB]">
            {isOnline ? (
              <span>Connected - Data will sync automatically</span>
            ) : (
              <span>Offline mode - Data will be saved locally and synced when online</span>
            )}
          </AlertDescription>
        </div>
      </Alert>

      {isOnline && offlineTrips.length > 0 && (
        <Alert className="border-[#FFD700] bg-[#2a2a1a] mt-4">
          <AlertDescription className="flex items-center justify-between">
            <span className="text-[#F9FAFB]">
              You have {offlineTrips.length} offline trip(s) ready to sync
            </span>
            <Button
              size="sm"
              onClick={syncOfflineTrips}
              className="transition-all duration-300"
              style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)', color: '#0a0a0a' }}
            >
              <Upload className="w-4 h-4 mr-2" />
              Sync Now
            </Button>
          </AlertDescription>
        </Alert>
      )}
    </>
  );
}
