import React from 'react';
import { Link } from 'react-router';
import { Code2, Trophy, Users, TrendingUp } from 'lucide-react';
import { topUsers, upcomingContests } from '../data/mockData';
import { formatDistanceToNow } from 'date-fns';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2 className="h-8 w-8 text-[#1E56A0]" aria-hidden="true" />
              <span className="text-xl font-bold text-[#1E56A0]">CodeArena</span>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="px-4 py-2 text-foreground hover:text-[#1E56A0] transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-6 py-2 bg-[#FF6B6B] text-white rounded-lg hover:bg-[#FF6B6B]/90 transition-colors"
              >
                Join the Arena
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1E56A0] to-[#4C84C3] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold mb-6">
              Master Competitive Programming
            </h1>
            <p className="text-xl mb-8 text-white/90">
              Join thousands of developers solving challenging problems, competing in contests,
              and improving their algorithmic skills.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/register"
                className="px-8 py-3 bg-[#FF6B6B] text-white rounded-lg hover:bg-[#FF6B6B]/90 transition-colors text-lg font-medium"
              >
                Get Started
              </Link>
              <Link
                to="/problems"
                className="px-8 py-3 bg-white text-[#1E56A0] rounded-lg hover:bg-white/90 transition-colors text-lg font-medium"
              >
                Explore Problems
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <Users className="h-12 w-12 mx-auto mb-3" aria-hidden="true" />
              <div className="text-3xl font-bold mb-1">100,000+</div>
              <div className="text-white/80">Active Users</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <Code2 className="h-12 w-12 mx-auto mb-3" aria-hidden="true" />
              <div className="text-3xl font-bold mb-1">5,000+</div>
              <div className="text-white/80">Problems</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <Trophy className="h-12 w-12 mx-auto mb-3" aria-hidden="true" />
              <div className="text-3xl font-bold mb-1">500+</div>
              <div className="text-white/80">Contests</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Coders */}
          <section aria-labelledby="top-coders-heading">
            <div className="bg-card rounded-lg border border-border p-6">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="h-6 w-6 text-[#1E56A0]" aria-hidden="true" />
                <h2 id="top-coders-heading" className="text-2xl font-bold">
                  Top Coders
                </h2>
              </div>
              <div className="space-y-3">
                {topUsers.map((user, index) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          index === 0
                            ? 'bg-yellow-500 text-white'
                            : index === 1
                            ? 'bg-gray-300 text-gray-800'
                            : index === 2
                            ? 'bg-orange-600 text-white'
                            : 'bg-muted text-muted-foreground'
                        }`}
                        aria-label={`Rank ${index + 1}`}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-medium">{user.username}</div>
                        <div className="text-sm text-muted-foreground">
                          {user.university}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-[#1E56A0]">
                        {user.rating}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {user.solvedProblems} solved
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Upcoming Contests */}
          <section aria-labelledby="upcoming-contests-heading">
            <div className="bg-card rounded-lg border border-border p-6">
              <div className="flex items-center gap-2 mb-6">
                <Trophy className="h-6 w-6 text-[#FF6B6B]" aria-hidden="true" />
                <h2 id="upcoming-contests-heading" className="text-2xl font-bold">
                  Upcoming Contests
                </h2>
              </div>
              <div className="space-y-4">
                {upcomingContests.map((contest) => (
                  <div
                    key={contest.id}
                    className="p-4 rounded-lg border border-border hover:border-[#1E56A0] transition-colors"
                  >
                    <h3 className="font-medium mb-2">{contest.name}</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Starts in</div>
                        <div className="font-medium text-[#FF6B6B]">
                          {formatDistanceToNow(contest.startTime)}
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Duration</div>
                        <div className="font-medium">{contest.duration} minutes</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Registered</div>
                        <div className="font-medium">
                          {contest.registered.toLocaleString()} users
                        </div>
                      </div>
                      <div className="flex items-end">
                        <Link
                          to={`/contests/${contest.id}`}
                          className="text-[#1E56A0] hover:underline font-medium"
                        >
                          Register →
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div className="text-sm text-muted-foreground">
              © 2026 CodeArena. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
