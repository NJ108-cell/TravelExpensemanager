import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import TripForm from "../components/trip/TripForm";
import OfflineStorage from "../components/trip/OfflineStorage";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function CaptureTrip() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [showConsent, setShowConsent] = useState(true);

  const createTripMutation = useMutation({
    mutationFn: (tripData) => {
      // If offline, store in localStorage
      if (!navigator.onLine) {
        const stored = JSON.parse(localStorage.getItem('offline_trips') || '[]');
        stored.push(tripData);
        localStorage.setItem('offline_trips', JSON.stringify(stored));
        return Promise.resolve(tripData);
      }
      return base44.entities.Trip.create(tripData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
      navigate(createPageUrl("TripList"));
    },
  });

  const handleSubmit = (tripData) => {
    createTripMutation.mutate(tripData);
  };

  const handleSync = async (tripData) => {
    await base44.entities.Trip.create(tripData);
    queryClient.invalidateQueries({ queryKey: ['trips'] });
  };

  return (
    <div className="min-h-screen p-6 md:p-8" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)' }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(createPageUrl("Dashboard"))}
            className="border-[#2a2a2a] text-[#F9FAFB] hover:bg-[#1a1a1a]"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-[#F9FAFB]">Capture New Trip</h1>
            <p className="text-[#9a9a9a] mt-1">Record your journey details for research purposes</p>
          </div>
        </div>

        {/* Offline Storage Status */}
        <OfflineStorage onSync={handleSync} />

        {/* Trip Form */}
        <div className="mt-6">
          <TripForm
            onSubmit={handleSubmit}
            onCancel={() => navigate(createPageUrl("Dashboard"))}
            isProcessing={createTripMutation.isPending}
          />
        </div>

        {/* Consent Dialog */}
        <Dialog open={showConsent} onOpenChange={setShowConsent}>
          <DialogContent className="bg-[#1a1a1a] border-[#2a2a2a]">
            <DialogHeader>
              <DialogTitle className="text-2xl text-[#F9FAFB] flex items-center gap-2">
                <span>🔒</span> Privacy & Data Consent
              </DialogTitle>
              <DialogDescription className="text-[#9a9a9a] space-y-4 pt-4">
                <p>
                  Welcome to the NATPAC Travel Data Capture System. Before you begin, please review our data collection practices:
                </p>
                <ul className="list-disc list-inside space-y-2 text-sm">
                  <li>We collect location data (GPS coordinates) to understand travel patterns</li>
                  <li>All data is used for transportation research purposes only</li>
                  <li>Your personal information is kept confidential and secure</li>
                  <li>Data may be anonymized for research publications</li>
                  <li>You can request data deletion at any time</li>
                  <li>Offline mode available - data syncs automatically when online</li>
                </ul>
                <p className="font-medium text-[#FFD700]">
                  By clicking "I Agree", you consent to these data collection practices.
                </p>
              </DialogDescription>
            </DialogHeader>
            <div className="flex gap-3 mt-4">
              <Button
                variant="outline"
                onClick={() => navigate(createPageUrl("Dashboard"))}
                className="flex-1 border-[#2a2a2a] text-[#F9FAFB] hover:bg-[#2a2a2a]"
              >
                Decline
              </Button>
              <Button
                onClick={() => setShowConsent(false)}
                className="flex-1 transition-all duration-300"
                style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)', color: '#0a0a0a' }}
              >
                I Agree
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}