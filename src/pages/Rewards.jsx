import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Trophy, Star, TrendingUp } from "lucide-react";
import BadgeCard from "../components/rewards/BadgeCard";
import LeaderboardCard from "../components/rewards/LeaderboardCard";
import ChallengeCard from "../components/rewards/ChallengeCard";

const BADGES = [
  { name: 'First Trip', description: 'Log your first trip', points: 10, requirement: 1 },
  { name: 'Explorer', description: 'Log 10 trips', points: 50, requirement: 10 },
  { name: 'Eco Warrior', description: 'Use eco-friendly transport 5 times', points: 30, requirement: 5 },
  { name: 'Commuter', description: 'Log 5 work trips', points: 25, requirement: 5 },
  { name: 'Week Streak', description: 'Log trips for 7 consecutive days', points: 100, requirement: 7 },
  { name: 'Month Streak', description: 'Log trips for 30 consecutive days', points: 300, requirement: 30 },
  { name: 'Data Champion', description: 'Submit 50 complete trips', points: 200, requirement: 50 },
  { name: 'Distance Master', description: 'Travel 500km total', points: 150, requirement: 500 },
];

export default function Rewards() {
  const queryClient = useQueryClient();
  const [userStats, setUserStats] = useState(null);

  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: trips = [] } = useQuery({
    queryKey: ['trips'],
    queryFn: () => base44.entities.Trip.list(),
    initialData: [],
  });

  const { data: allGamification = [] } = useQuery({
    queryKey: ['allGamification'],
    queryFn: () => base44.entities.Gamification.list('-total_points'),
    initialData: [],
  });

  const { data: myGamification } = useQuery({
    queryKey: ['myGamification'],
    queryFn: async () => {
      const results = await base44.entities.Gamification.filter({ user_email: user?.email });
      return results[0];
    },
    enabled: !!user?.email,
  });

  const createGamificationMutation = useMutation({
    mutationFn: (data) => base44.entities.Gamification.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myGamification'] });
      queryClient.invalidateQueries({ queryKey: ['allGamification'] });
    },
  });

  const updateGamificationMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Gamification.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myGamification'] });
      queryClient.invalidateQueries({ queryKey: ['allGamification'] });
    },
  });

  useEffect(() => {
    if (!user || !trips) return;

    const submittedTrips = trips.filter(t => t.status === 'submitted');
    const totalDistance = submittedTrips.reduce((sum, t) => sum + (t.distance || 0), 0);
    const ecoTrips = submittedTrips.filter(t => ['walking', 'bicycle', 'metro', 'bus', 'train'].includes(t.mode)).length;
    const workTrips = submittedTrips.filter(t => t.purpose === 'work').length;

    // Calculate streak
    const sortedDates = submittedTrips
      .map(t => new Date(t.created_date).toDateString())
      .filter((date, index, self) => self.indexOf(date) === index)
      .sort((a, b) => new Date(b) - new Date(a));

    let streak = 0;
    let lastDate = new Date();
    for (const dateStr of sortedDates) {
      const date = new Date(dateStr);
      const diffDays = Math.floor((lastDate - date) / (1000 * 60 * 60 * 24));
      if (diffDays <= 1) {
        streak++;
        lastDate = date;
      } else {
        break;
      }
    }

    const stats = {
      totalTrips: submittedTrips.length,
      totalDistance,
      ecoTrips,
      workTrips,
      streak
    };

    setUserStats(stats);

    // Calculate points and badges
    let totalPoints = submittedTrips.length * 10; // 10 points per trip
    const earnedBadges = [];

    BADGES.forEach(badge => {
      let earned = false;
      switch(badge.name) {
        case 'First Trip':
          earned = stats.totalTrips >= 1;
          break;
        case 'Explorer':
          earned = stats.totalTrips >= 10;
          break;
        case 'Eco Warrior':
          earned = stats.ecoTrips >= 5;
          break;
        case 'Commuter':
          earned = stats.workTrips >= 5;
          break;
        case 'Week Streak':
          earned = stats.streak >= 7;
          break;
        case 'Month Streak':
          earned = stats.streak >= 30;
          break;
        case 'Data Champion':
          earned = stats.totalTrips >= 50;
          break;
        case 'Distance Master':
          earned = stats.totalDistance >= 500;
          break;
      }
      if (earned) {
        earnedBadges.push(badge.name);
        totalPoints += badge.points;
      }
    });

    const level = Math.floor(totalPoints / 100) + 1;

    // Update or create gamification record
    const gamificationData = {
      user_email: user.email,
      total_points: totalPoints,
      level,
      badges: earnedBadges,
      streak_days: stats.streak,
      last_activity_date: new Date().toISOString().split('T')[0],
      trips_count: stats.totalTrips
    };

    if (myGamification) {
      updateGamificationMutation.mutate({ id: myGamification.id, data: gamificationData });
    } else {
      createGamificationMutation.mutate(gamificationData);
    }
  }, [trips, user, myGamification]);

  const currentLevel = myGamification?.level || 1;
  const currentPoints = myGamification?.total_points || 0;
  const pointsToNextLevel = currentLevel * 100;
  const pointsInCurrentLevel = currentPoints % 100;
  const progressToNextLevel = (pointsInCurrentLevel / 100) * 100;

  const challenges = [
    {
      icon: '🎯',
      title: 'Daily Commuter',
      description: 'Log 5 trips this week',
      current: userStats?.totalTrips || 0,
      target: 5,
      reward: 50,
      timeLeft: '3 days left'
    },
    {
      icon: '🌱',
      title: 'Go Green',
      description: 'Use eco-friendly transport 3 times',
      current: userStats?.ecoTrips || 0,
      target: 3,
      reward: 30,
      timeLeft: '5 days left'
    },
    {
      icon: '🏃',
      title: 'Distance Runner',
      description: 'Travel 50km this month',
      current: Math.floor(userStats?.totalDistance || 0),
      target: 50,
      reward: 75,
      timeLeft: '12 days left'
    }
  ];

  const leaderboard = allGamification
    .map((g, index) => ({
      rank: index + 1,
      user: g.user_email?.split('@')[0] || 'User',
      points: g.total_points,
      isCurrentUser: g.user_email === user?.email
    }))
    .slice(0, 10);

  return (
    <div className="min-h-screen p-6 md:p-8" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)' }}>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl font-bold text-[#F9FAFB] mb-2">Rewards & Achievements 🏆</h1>
            <p className="text-[#9a9a9a] text-lg">Track your progress and compete with others</p>
          </div>
        </div>

        {/* Level Progress */}
        <Card className="border-[#2a2a2a] hover-lift" style={{ background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)' }}>
          <CardContent className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl"
                     style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)' }}>
                  <Trophy className="w-10 h-10 text-[#0a0a0a]" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-[#F9FAFB]">Level {currentLevel}</h2>
                  <p className="text-[#9a9a9a]">{currentPoints} total points</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-[#9a9a9a] mb-1">Next Level</p>
                <p className="text-2xl font-bold text-[#FFD700]">{pointsToNextLevel - pointsInCurrentLevel} points</p>
              </div>
            </div>
            <Progress value={progressToNextLevel} className="h-4" />
            <p className="text-sm text-[#9a9a9a] mt-2 text-center">
              {pointsInCurrentLevel} / 100 points to Level {currentLevel + 1}
            </p>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-[#2a2a2a]" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
            <CardContent className="p-6 text-center">
              <Star className="w-12 h-12 text-[#FFD700] mx-auto mb-3" />
              <p className="text-3xl font-bold text-[#F9FAFB] mb-1">{myGamification?.badges?.length || 0}</p>
              <p className="text-[#9a9a9a]">Badges Earned</p>
            </CardContent>
          </Card>

          <Card className="border-[#2a2a2a]" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
            <CardContent className="p-6 text-center">
              <TrendingUp className="w-12 h-12 text-[#FFD700] mx-auto mb-3" />
              <p className="text-3xl font-bold text-[#F9FAFB] mb-1">{userStats?.streak || 0}</p>
              <p className="text-[#9a9a9a]">Day Streak 🔥</p>
            </CardContent>
          </Card>

          <Card className="border-[#2a2a2a]" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
            <CardContent className="p-6 text-center">
              <Trophy className="w-12 h-12 text-[#FFD700] mx-auto mb-3" />
              <p className="text-3xl font-bold text-[#F9FAFB] mb-1">
                #{leaderboard.find(l => l.isCurrentUser)?.rank || '-'}
              </p>
              <p className="text-[#9a9a9a]">Leaderboard Rank</p>
            </CardContent>
          </Card>
        </div>

        {/* Active Challenges */}
        <div>
          <h2 className="text-2xl font-bold text-[#F9FAFB] mb-6">Active Challenges</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {challenges.map((challenge, index) => (
              <ChallengeCard key={index} challenge={challenge} />
            ))}
          </div>
        </div>

        {/* Badges */}
        <div>
          <h2 className="text-2xl font-bold text-[#F9FAFB] mb-6">Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {BADGES.map((badge, index) => (
              <BadgeCard
                key={index}
                badge={badge}
                unlocked={myGamification?.badges?.includes(badge.name)}
              />
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div>
          <h2 className="text-2xl font-bold text-[#F9FAFB] mb-6">Leaderboard 🏅</h2>
          <div className="space-y-3">
            {leaderboard.map((entry) => (
              <LeaderboardCard key={entry.rank} {...entry} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}