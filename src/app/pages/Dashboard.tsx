import React from 'react';
import { Link } from 'react-router';
import { Trophy, TrendingUp, Target, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { currentUser, ratingHistory, problemTagsBreakdown, upcomingContests, problems } from '../data/mockData';
import { formatDistanceToNow } from 'date-fns';
import { Header } from '../components/Header';

export function Dashboard() {
  const COLORS = ['#1E56A0', '#4C84C3', '#FF6B6B', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899'];

  // Recommended problems based on user rating
  const recommendedProblems = problems.filter((p) => p.difficulty === 'Medium').slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* User Profile Header */}
        <section className="bg-card rounded-lg border border-border p-6 mb-8" aria-labelledby="profile-heading">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-full bg-[#1E56A0] flex items-center justify-center text-white text-3xl font-bold">
                {currentUser.username.charAt(0)}
              </div>
              <div>
                <h1 id="profile-heading" className="text-3xl font-bold">
                  {currentUser.username}
                </h1>
                <p className="text-muted-foreground">
                  {currentUser.university} • {currentUser.country}
                </p>
              </div>
            </div>
            <div className="flex gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#1E56A0]">
                  {currentUser.rating}
                </div>
                <div className="text-sm text-muted-foreground">Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#4C84C3]">
                  {currentUser.maxRating}
                </div>
                <div className="text-sm text-muted-foreground">Max Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#10B981]">
                  {currentUser.solvedProblems}
                </div>
                <div className="text-sm text-muted-foreground">Solved</div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Charts */}
          <div className="lg:col-span-2 space-y-8">
            {/* Rating Progress */}
            <section className="bg-card rounded-lg border border-border p-6" aria-labelledby="rating-heading">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="h-6 w-6 text-[#1E56A0]" aria-hidden="true" />
                <h2 id="rating-heading" className="text-2xl font-bold">
                  Rating Progress
                </h2>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={ratingHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    dataKey="date"
                    stroke="#64748B"
                    tick={{ fill: '#64748B' }}
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short' })}
                  />
                  <YAxis stroke="#64748B" tick={{ fill: '#64748B' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: '8px',
                    }}
                    labelFormatter={(value) => new Date(value).toLocaleDateString()}
                  />
                  <Line
                    type="monotone"
                    dataKey="rating"
                    stroke="#1E56A0"
                    strokeWidth={3}
                    dot={{ fill: '#1E56A0', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </section>

            {/* Recommended Practice Problems */}
            <section className="bg-card rounded-lg border border-border p-6" aria-labelledby="recommended-heading">
              <div className="flex items-center gap-2 mb-6">
                <Target className="h-6 w-6 text-[#FF6B6B]" aria-hidden="true" />
                <h2 id="recommended-heading" className="text-2xl font-bold">
                  Recommended Practice
                </h2>
              </div>
              <div className="space-y-3">
                {recommendedProblems.map((problem) => (
                  <Link
                    key={problem.id}
                    to={`/problems/${problem.id}`}
                    className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-[#1E56A0] transition-colors group"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-bold text-muted-foreground">
                          {problem.code}.
                        </span>
                        <span className="font-medium group-hover:text-[#1E56A0] transition-colors">
                          {problem.title}
                        </span>
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        {problem.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {problem.solvedCount.toLocaleString()} solved
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Problem Tags Breakdown */}
            <section className="bg-card rounded-lg border border-border p-6" aria-labelledby="tags-heading">
              <h2 id="tags-heading" className="text-xl font-bold mb-6">
                Problems by Tag
              </h2>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={problemTagsBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {problemTagsBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </section>

            {/* Upcoming Contests */}
            <section className="bg-card rounded-lg border border-border p-6" aria-labelledby="contests-heading">
              <div className="flex items-center gap-2 mb-6">
                <Calendar className="h-6 w-6 text-[#FF6B6B]" aria-hidden="true" />
                <h2 id="contests-heading" className="text-xl font-bold">
                  Upcoming Contests
                </h2>
              </div>
              <div className="space-y-4">
                {upcomingContests.map((contest) => (
                  <div
                    key={contest.id}
                    className="p-4 rounded-lg border border-border hover:border-[#FF6B6B] transition-colors"
                  >
                    <h3 className="font-medium mb-2 text-sm">{contest.name}</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Starts in</span>
                        <span className="font-medium text-[#FF6B6B]">
                          {formatDistanceToNow(contest.startTime)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duration</span>
                        <span className="font-medium">{contest.duration}m</span>
                      </div>
                    </div>
                    <Link
                      to={`/contests/${contest.id}`}
                      className="block mt-3 text-center py-2 bg-[#FF6B6B] text-white rounded-md hover:bg-[#FF6B6B]/90 transition-colors"
                    >
                      Register
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
