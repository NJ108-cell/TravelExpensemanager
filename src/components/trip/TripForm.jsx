
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EnhancedLocationCapture from "../location/EnhancedLocationCapture";
import { Save, Send } from "lucide-react";

export default function TripForm({ trip, onSubmit, onCancel, isProcessing }) {
  const [formData, setFormData] = useState(trip || {
    trip_number: `TRIP-${Date.now()}`,
    origin_lat: null,
    origin_long: null,
    origin_time: new Date().toISOString().slice(0, 16),
    origin_name: '',
    destination_lat: null,
    destination_long: null,
    destination_time: '',
    destination_name: '',
    mode: '',
    distance: '',
    purpose: '',
    companions: 0,
    frequency: '',
    cost: 0,
    notes: '',
    status: 'draft'
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleOriginCapture = (location) => {
    setFormData(prev => ({
      ...prev,
      origin_lat: location.lat,
      origin_long: location.long,
      origin_name: location.name
    }));
  };

  const handleDestinationCapture = (location) => {
    setFormData(prev => ({
      ...prev,
      destination_lat: location.lat,
      destination_long: location.long,
      destination_name: location.name
    }));
  };

  const handleSubmit = (status) => {
    onSubmit({ ...formData, status });
  };

  return (
    <div className="space-y-6">
      <Card className="border-[#2a2a2a] overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
        <CardHeader className="border-b border-[#2a2a2a] pb-4">
          <CardTitle className="text-[#F9FAFB] flex items-center gap-2">
            <span className="text-2xl">📍</span>
            Trip Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Location Capture */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label className="text-[#F9FAFB] font-semibold">Origin Location</Label>
              <EnhancedLocationCapture 
                label="Origin" 
                onLocationCapture={handleOriginCapture}
                initialLat={formData.origin_lat}
                initialLong={formData.origin_long}
              />
            </div>
            <div className="space-y-3">
              <Label className="text-[#F9FAFB] font-semibold">Destination Location</Label>
              <EnhancedLocationCapture 
                label="Destination" 
                onLocationCapture={handleDestinationCapture}
                initialLat={formData.destination_lat}
                initialLong={formData.destination_long}
              />
            </div>
          </div>

          {/* Time Inputs */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-[#F9FAFB] font-semibold">Departure Time</Label>
              <Input
                type="datetime-local"
                value={formData.origin_time}
                onChange={(e) => handleChange('origin_time', e.target.value)}
                className="bg-[#2a2a2a] border-[#B0B0B0] text-[#F9FAFB] focus:border-[#FFD700]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[#F9FAFB] font-semibold">Arrival Time</Label>
              <Input
                type="datetime-local"
                value={formData.destination_time}
                onChange={(e) => handleChange('destination_time', e.target.value)}
                className="bg-[#2a2a2a] border-[#B0B0B0] text-[#F9FAFB] focus:border-[#FFD700]"
              />
            </div>
          </div>

          {/* Trip Details */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-[#F9FAFB] font-semibold">Mode of Transport</Label>
              <Select value={formData.mode} onValueChange={(value) => handleChange('mode', value)}>
                <SelectTrigger className="bg-[#2a2a2a] border-[#B0B0B0] text-[#F9FAFB]">
                  <SelectValue placeholder="Select mode" />
                </SelectTrigger>
                <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                  <SelectItem value="walking">Walking</SelectItem>
                  <SelectItem value="bicycle">Bicycle</SelectItem>
                  <SelectItem value="motorcycle">Motorcycle</SelectItem>
                  <SelectItem value="car">Car</SelectItem>
                  <SelectItem value="bus">Bus</SelectItem>
                  <SelectItem value="train">Train</SelectItem>
                  <SelectItem value="metro">Metro</SelectItem>
                  <SelectItem value="auto_rickshaw">Auto Rickshaw</SelectItem>
                  <SelectItem value="taxi">Taxi</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-[#F9FAFB] font-semibold">Purpose</Label>
              <Select value={formData.purpose} onValueChange={(value) => handleChange('purpose', value)}>
                <SelectTrigger className="bg-[#2a2a2a] border-[#B0B0B0] text-[#F9FAFB]">
                  <SelectValue placeholder="Select purpose" />
                </SelectTrigger>
                <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                  <SelectItem value="work">Work</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="shopping">Shopping</SelectItem>
                  <SelectItem value="recreation">Recreation</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="social">Social</SelectItem>
                  <SelectItem value="personal_business">Personal Business</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label className="text-[#F9FAFB] font-semibold">Distance (km)</Label>
              <Input
                type="number"
                step="0.1"
                value={formData.distance}
                onChange={(e) => handleChange('distance', parseFloat(e.target.value))}
                className="bg-[#2a2a2a] border-[#B0B0B0] text-[#F9FAFB] focus:border-[#FFD700]"
                placeholder="0.0"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[#F9FAFB] font-semibold">Companions</Label>
              <Input
                type="number"
                value={formData.companions}
                onChange={(e) => handleChange('companions', parseInt(e.target.value))}
                className="bg-[#2a2a2a] border-[#B0B0B0] text-[#F9FAFB] focus:border-[#FFD700]"
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[#F9FAFB] font-semibold">Cost (₹)</Label>
              <Input
                type="number"
                step="0.01"
                value={formData.cost}
                onChange={(e) => handleChange('cost', parseFloat(e.target.value))}
                className="bg-[#2a2a2a] border-[#B0B0B0] text-[#F9FAFB] focus:border-[#FFD700]"
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-[#F9FAFB] font-semibold">Frequency</Label>
            <Select value={formData.frequency} onValueChange={(value) => handleChange('frequency', value)}>
              <SelectTrigger className="bg-[#2a2a2a] border-[#B0B0B0] text-[#F9FAFB]">
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="occasional">Occasional</SelectItem>
                <SelectItem value="one_time">One Time</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-[#F9FAFB] font-semibold">Additional Notes</Label>
            <Textarea
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              className="bg-[#2a2a2a] border-[#B0B0B0] text-[#F9FAFB] focus:border-[#FFD700] min-h-[100px]"
              placeholder="Add any additional information about this trip..."
            />
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isProcessing}
          className="border-[#2a2a2a] text-[#F9FAFB] hover:bg-[#1a1a1a]"
        >
          Cancel
        </Button>
        <Button
          type="button"
          onClick={() => handleSubmit('draft')}
          disabled={isProcessing}
          className="transition-all duration-300 hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)', color: '#F9FAFB' }}
        >
          <Save className="w-4 h-4 mr-2" />
          Save Draft
        </Button>
        <Button
          type="button"
          onClick={() => handleSubmit('submitted')}
          disabled={isProcessing}
          className="transition-all duration-300 hover:scale-105 golden-glow"
          style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)', color: '#0a0a0a' }}
        >
          <Send className="w-4 h-4 mr-2" />
          Submit Trip
        </Button>
      </div>
    </div>
  );
}
