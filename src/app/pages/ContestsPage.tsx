import React from 'react';
import { Link } from 'react-router';
import { Trophy, Clock, Users, Calendar } from 'lucide-react';
import { upcomingContests } from '../data/mockData';
import { Header } from '../components/Header';
import { formatDistanceToNow, format } from 'date-fns';

export function ContestsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Contests</h1>
          <p className="text-muted-foreground">
            Compete with programmers from around the world
          </p>
        </div>

        {/* Upcoming Contests */}
        <section className="mb-12" aria-labelledby="upcoming-heading">
          <div className="flex items-center gap-2 mb-6">
            <Calendar className="h-6 w-6 text-[#FF6B6B]" aria-hidden="true" />
            <h2 id="upcoming-heading" className="text-2xl font-bold">
              Upcoming Contests
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingContests.map((contest) => (
              <div
                key={contest.id}
                className="bg-card rounded-lg border border-border hover:border-[#1E56A0] hover:shadow-lg transition-all p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <Trophy className="h-8 w-8 text-[#FF6B6B]" aria-hidden="true" />
                  <span className="px-2 py-1 bg-[#10B981]/10 text-[#10B981] text-xs font-medium rounded">
                    Upcoming
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-4">{contest.name}</h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <div>
                      <div className="text-muted-foreground">Starts in</div>
                      <div className="font-medium text-[#FF6B6B]">
                        {formatDistanceToNow(contest.startTime)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <div>
                      <div className="text-muted-foreground">Start Time</div>
                      <div className="font-medium">
                        {format(contest.startTime, 'MMM dd, yyyy HH:mm')}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <div>
                      <div className="text-muted-foreground">Duration</div>
                      <div className="font-medium">{contest.duration} minutes</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <div>
                      <div className="text-muted-foreground">Registered</div>
                      <div className="font-medium">
                        {contest.registered.toLocaleString()} participants
                      </div>
                    </div>
                  </div>
                </div>

                <Link
                  to={`/contests/${contest.id}`}
                  className="block w-full text-center py-3 bg-[#FF6B6B] text-white rounded-md hover:bg-[#FF6B6B]/90 transition-colors font-medium"
                >
                  Register Now
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Past Contests */}
        <section aria-labelledby="past-heading">
          <div className="flex items-center gap-2 mb-6">
            <Trophy className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
            <h2 id="past-heading" className="text-2xl font-bold">
              Past Contests
            </h2>
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <div className="space-y-4">
              {[
                { name: 'Codeforces Round #924 (Div. 2)', date: '2026-03-10', participants: 15234 },
                { name: 'Educational Codeforces Round 162', date: '2026-03-08', participants: 9876 },
                { name: 'Codeforces Round #923 (Div. 1)', date: '2026-03-05', participants: 6543 },
              ].map((contest, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-lg hover:bg-muted transition-colors"
                >
                  <div>
                    <h3 className="font-medium mb-1">{contest.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{format(new Date(contest.date), 'MMM dd, yyyy')}</span>
                      <span>{contest.participants.toLocaleString()} participants</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 border border-border rounded-md hover:bg-muted transition-colors text-sm">
                      Standings
                    </button>
                    <button className="px-4 py-2 bg-[#1E56A0] text-white rounded-md hover:bg-[#1E56A0]/90 transition-colors text-sm">
                      Practice
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
