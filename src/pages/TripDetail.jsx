import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Edit, Trash2, MapPin, Clock, Navigation, Users, DollarSign, Calendar } from "lucide-react";
import { format } from "date-fns";
import MapView from "../components/trip/MapView";
import TripForm from "../components/trip/TripForm";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function TripDetail() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const urlParams = new URLSearchParams(window.location.search);
  const tripId = urlParams.get('id');

  const { data: trips = [] } = useQuery({
    queryKey: ['trips'],
    queryFn: () => base44.entities.Trip.list(),
    initialData: [],
  });

  const trip = trips.find(t => t.id === tripId);

  const updateTripMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Trip.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
      setIsEditing(false);
    },
  });

  const deleteTripMutation = useMutation({
    mutationFn: (id) => base44.entities.Trip.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
      navigate(createPageUrl("TripList"));
    },
  });

  if (!trip) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #131313 0%, #1a1a1a 100%)' }}>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#F9FAFB] mb-4">Trip not found</h2>
          <Button onClick={() => navigate(createPageUrl("TripList"))}
                  style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)', color: '#131313' }}>
            Back to Trips
          </Button>
        </div>
      </div>
    );
  }

  if (isEditing) {
    return (
      <div className="min-h-screen p-6 md:p-8" style={{ background: 'linear-gradient(135deg, #131313 0%, #1a1a1a 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsEditing(false)}
              className="border-[#3C3C3C] text-[#F9FAFB] hover:bg-[#282828]"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-[#F9FAFB]">Edit Trip</h1>
              <p className="text-[#B0B0B0] mt-1">Update trip details</p>
            </div>
          </div>

          <TripForm
            trip={trip}
            onSubmit={(data) => updateTripMutation.mutate({ id: trip.id, data })}
            onCancel={() => setIsEditing(false)}
            isProcessing={updateTripMutation.isPending}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 md:p-8" style={{ background: 'linear-gradient(135deg, #131313 0%, #1a1a1a 100%)' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate(createPageUrl("TripList"))}
              className="border-[#3C3C3C] text-[#F9FAFB] hover:bg-[#282828]"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-[#F9FAFB]">Trip Details</h1>
              <p className="text-[#B0B0B0] mt-1">{trip.trip_number}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => setIsEditing(true)}
              className="border-[#3C3C3C] text-[#F9FAFB] hover:bg-[#282828]"
              variant="outline"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button
              onClick={() => setShowDeleteDialog(true)}
              variant="outline"
              className="border-red-900 text-red-500 hover:bg-red-950"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-[#3C3C3C]" style={{ background: 'linear-gradient(135deg, #282828 0%, #1a1a1a 100%)' }}>
              <CardHeader className="border-b border-[#3C3C3C]">
                <CardTitle className="text-[#F9FAFB] flex items-center justify-between">
                  Trip Information
                  <Badge className={trip.status === 'submitted' ? 'bg-[#FFD700] text-[#131313]' : 'bg-[#3C3C3C] text-[#B0B0B0]'}>
                    {trip.status}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 text-[#FFD700] mb-2">
                        <MapPin className="w-4 h-4" />
                        <span className="font-semibold">Origin</span>
                      </div>
                      <p className="text-[#F9FAFB]">{trip.origin_name || 'N/A'}</p>
                      <p className="text-sm text-[#B0B0B0]">
                        {trip.origin_lat?.toFixed(6)}, {trip.origin_long?.toFixed(6)}
                      </p>
                    </div>

                    {trip.origin_time && (
                      <div>
                        <div className="flex items-center gap-2 text-[#FFD700] mb-2">
                          <Clock className="w-4 h-4" />
                          <span className="font-semibold">Departure</span>
                        </div>
                        <p className="text-[#F9FAFB]">
                          {format(new Date(trip.origin_time), 'PPpp')}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 text-[#FFC300] mb-2">
                        <Navigation className="w-4 h-4" />
                        <span className="font-semibold">Destination</span>
                      </div>
                      <p className="text-[#F9FAFB]">{trip.destination_name || 'N/A'}</p>
                      <p className="text-sm text-[#B0B0B0]">
                        {trip.destination_lat?.toFixed(6)}, {trip.destination_long?.toFixed(6)}
                      </p>
                    </div>

                    {trip.destination_time && (
                      <div>
                        <div className="flex items-center gap-2 text-[#FFC300] mb-2">
                          <Clock className="w-4 h-4" />
                          <span className="font-semibold">Arrival</span>
                        </div>
                        <p className="text-[#F9FAFB]">
                          {format(new Date(trip.destination_time), 'PPpp')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Map */}
            <Card className="border-[#3C3C3C]" style={{ background: 'linear-gradient(135deg, #282828 0%, #1a1a1a 100%)' }}>
              <CardHeader className="border-b border-[#3C3C3C]">
                <CardTitle className="text-[#F9FAFB]">Route Map</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <MapView trip={trip} />
              </CardContent>
            </Card>

            {trip.notes && (
              <Card className="border-[#3C3C3C]" style={{ background: 'linear-gradient(135deg, #282828 0%, #1a1a1a 100%)' }}>
                <CardHeader className="border-b border-[#3C3C3C]">
                  <CardTitle className="text-[#F9FAFB]">Notes</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-[#F9FAFB]">{trip.notes}</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="border-[#3C3C3C]" style={{ background: 'linear-gradient(135deg, #282828 0%, #1a1a1a 100%)' }}>
              <CardHeader className="border-b border-[#3C3C3C]">
                <CardTitle className="text-[#F9FAFB]">Trip Details</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <p className="text-sm text-[#B0B0B0] mb-1">Mode</p>
                  <p className="text-[#F9FAFB] font-medium">
                    {trip.mode?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-[#B0B0B0] mb-1">Purpose</p>
                  <p className="text-[#F9FAFB] font-medium">
                    {trip.purpose?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-[#B0B0B0] mb-1">Frequency</p>
                  <p className="text-[#F9FAFB] font-medium">
                    {trip.frequency?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </p>
                </div>

                {trip.distance && (
                  <div>
                    <p className="text-sm text-[#B0B0B0] mb-1">Distance</p>
                    <p className="text-[#FFD700] font-bold text-lg">{trip.distance} km</p>
                  </div>
                )}

                {trip.companions > 0 && (
                  <div>
                    <div className="flex items-center gap-2 text-[#B0B0B0] mb-1">
                      <Users className="w-4 h-4" />
                      <p className="text-sm">Companions</p>
                    </div>
                    <p className="text-[#F9FAFB] font-medium">{trip.companions}</p>
                  </div>
                )}

                {trip.cost > 0 && (
                  <div>
                    <div className="flex items-center gap-2 text-[#B0B0B0] mb-1">
                      <DollarSign className="w-4 h-4" />
                      <p className="text-sm">Cost</p>
                    </div>
                    <p className="text-[#FFD700] font-bold text-lg">₹{trip.cost}</p>
                  </div>
                )}

                <div className="pt-4 border-t border-[#3C3C3C]">
                  <div className="flex items-center gap-2 text-[#B0B0B0] mb-1">
                    <Calendar className="w-4 h-4" />
                    <p className="text-sm">Created</p>
                  </div>
                  <p className="text-[#F9FAFB] text-sm">
                    {format(new Date(trip.created_date), 'PPpp')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Delete Dialog */}
        <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <AlertDialogContent className="bg-[#282828] border-[#3C3C3C]">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-[#F9FAFB]">Delete Trip</AlertDialogTitle>
              <AlertDialogDescription className="text-[#B0B0B0]">
                Are you sure you want to delete this trip? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="border-[#3C3C3C] text-[#F9FAFB] hover:bg-[#3C3C3C]">
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => deleteTripMutation.mutate(trip.id)}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}