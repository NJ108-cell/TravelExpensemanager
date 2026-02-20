import React, { useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import PointsDisplay from "../components/gamification/PointsDisplay";
import BadgeDisplay from "../components/gamification/BadgeDisplay";
import ChallengesDisplay from "../components/gamification/ChallengesDisplay";
import LeaderboardDisplay from "../components/gamification/LeaderboardDisplay";

export default function Gamification() {
  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: gamificationRecords = [] } = useQuery({
    queryKey: ['gamification'],
    queryFn: () => base44.entities.Gamification.list('-total_points'),
    initialData: [],
  });

  const { data: trips = [] } = useQuery({
    queryKey: ['trips'],
    queryFn: () => base44.entities.Trip.list(),
    initialData: [],
  });

  const userGamification = gamificationRecords.find(g => g.user_email === user?.email);

  const createGamificationMutation = useMutation({
    mutationFn: (data) => base44.entities.Gamification.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gamification'] });
    },
  });

  const updateGamificationMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Gamification.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gamification'] });
    },
  });

  // Initialize or update gamification data
  useEffect(() => {
    if (!user) return;

    const userTrips = trips.filter(t => t.created_by === user.email);
    const submittedTrips = userTrips.filter(t => t.status === 'submitted');
    const totalDistance = submittedTrips.reduce((sum, t) => sum + (t.distance || 0), 0);
    
    // Calculate points
    let points = submittedTrips.length * 10; // 10 points per trip
    points += Math.floor(totalDistance); // 1 point per km
    
    // Badge logic
    const badges = [];
    if (submittedTrips.length >= 1) badges.push('first_trip');
    if (submittedTrips.length >= 10) badges.push('trip_10');
    if (submittedTrips.length >= 50) badges.push('trip_50');
    if (submittedTrips.length >= 100) badges.push('trip_100');
    if (totalDistance >= 100) badges.push('distance_100');
    if (totalDistance >= 1000) badges.push('distance_1000');

    const level = Math.floor(points / 100) + 1;

    if (!userGamification && submittedTrips.length > 0) {
      createGamificationMutation.mutate({
        user_email: user.email,
        total_points: points,
        level: level,
        badges: badges,
        trips_completed: submittedTrips.length,
        distance_traveled: totalDistance,
        streak_days: 0,
        last_activity_date: new Date().toISOString().split('T')[0],
        active_challenges: [
          { id: 'daily_trip', name: 'Daily Commute', progress: submittedTrips.length % 1, target: 1, reward: 50, completed: false },
          { id: 'weekly_distance', name: 'Weekly Wanderer', progress: totalDistance % 50, target: 50, reward: 200, completed: false },
        ]
      });
    } else if (userGamification) {
      updateGamificationMutation.mutate({
        id: userGamification.id,
        data: {
          total_points: points,
          level: level,
          badges: badges,
          trips_completed: submittedTrips.length,
          distance_traveled: totalDistance,
        }
      });
    }
  }, [trips, user]);

  return (
    <div className="min-h-screen p-6 md:p-8" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #141414 100%)' }}>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-[#F9FAFB] mb-2">Rewards & Achievements 🏆</h1>
          <p className="text-[#B0B0B0] text-lg">Track your progress and compete with others</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <PointsDisplay gamification={userGamification} />
            <BadgeDisplay gamification={userGamification} />
            <ChallengesDisplay gamification={userGamification} />
          </div>

          {/* Right Column */}
          <div>
            <LeaderboardDisplay leaderboardData={gamificationRecords} currentUser={user} />
          </div>
        </div>
      </div>
    </div>
  );
}