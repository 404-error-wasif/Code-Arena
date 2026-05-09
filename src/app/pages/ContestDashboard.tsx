import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { Clock, AlertCircle, Trophy } from 'lucide-react';
import { Header } from '../components/Header';
import { DifficultyBadge } from '../components/DifficultyBadge';

export function ContestDashboard() {
  const [timeRemaining, setTimeRemaining] = useState(5400); // 90 minutes in seconds

  // Countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const contestProblems = [
    {
      id: '1',
      code: 'A',
      title: 'Array Manipulation',
      difficulty: 'Easy' as const,
      points: 500,
      solved: 1234,
      submissions: 2345,
    },
    {
      id: '2',
      code: 'B',
      title: 'String Reversal',
      difficulty: 'Easy' as const,
      points: 1000,
      solved: 892,
      submissions: 1876,
    },
    {
      id: '3',
      code: 'C',
      title: 'Graph Coloring',
      difficulty: 'Medium' as const,
      points: 1500,
      solved: 456,
      submissions: 1234,
    },
    {
      id: '4',
      code: 'D',
      title: 'Dynamic Programming Challenge',
      difficulty: 'Hard' as const,
      points: 2500,
      solved: 123,
      submissions: 567,
    },
  ];

  const announcements = [
    {
      id: '1',
      time: '00:05:00',
      message: 'Contest has started! Good luck to all participants.',
      type: 'info' as const,
    },
    {
      id: '2',
      time: '00:23:15',
      message: 'Clarification for Problem C: The graph is guaranteed to be connected.',
      type: 'warning' as const,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Contest Timer Header */}
      <div className="bg-[#FF6B6B] text-white sticky top-16 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold mb-1">Codeforces Round #925 (Div. 2)</h1>
              <p className="text-white/90">Official Contest - Active</p>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8" aria-hidden="true" />
              <div>
                <div className="text-sm text-white/80">Time Remaining</div>
                <div className="text-3xl font-bold font-mono" aria-live="polite">
                  {formatTime(timeRemaining)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Problems */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Problems</h2>
              <Link
                to="/leaderboard"
                className="flex items-center gap-2 px-4 py-2 bg-[#1E56A0] text-white rounded-md hover:bg-[#1E56A0]/90 transition-colors"
              >
                <Trophy className="h-4 w-4" aria-hidden="true" />
                Standings
              </Link>
            </div>

            <div className="space-y-4">
              {contestProblems.map((problem) => (
                <Link
                  key={problem.id}
                  to={`/problems/${problem.id}`}
                  className="block bg-card rounded-lg border border-border hover:border-[#1E56A0] hover:shadow-lg transition-all p-6 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#1E56A0] flex items-center justify-center text-white text-2xl font-bold">
                        {problem.code}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold group-hover:text-[#1E56A0] transition-colors">
                          {problem.title}
                        </h3>
                        <div className="flex items-center gap-3 mt-2">
                          <DifficultyBadge difficulty={problem.difficulty} />
                          <span className="text-sm font-medium text-[#FF6B6B]">
                            {problem.points} points
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div>
                      <span className="font-medium text-[#10B981]">
                        {problem.solved}
                      </span>{' '}
                      solved
                    </div>
                    <div>
                      <span className="font-medium">{problem.submissions}</span> submissions
                    </div>
                    <div>
                      Success rate:{' '}
                      <span className="font-medium">
                        {Math.round((problem.solved / problem.submissions) * 100)}%
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column - Announcements and Info */}
          <div className="space-y-6">
            {/* Announcements */}
            <section className="bg-card rounded-lg border border-border p-6" aria-labelledby="announcements-heading">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
                <h2 id="announcements-heading" className="text-xl font-bold">
                  Announcements
                </h2>
              </div>

              <div className="space-y-3">
                {announcements.map((announcement) => (
                  <div
                    key={announcement.id}
                    className={`p-3 rounded-md border ${
                      announcement.type === 'warning'
                        ? 'bg-[#F59E0B]/10 border-[#F59E0B]/20'
                        : 'bg-[#3B82F6]/10 border-[#3B82F6]/20'
                    }`}
                  >
                    <div className="text-xs text-muted-foreground mb-1">
                      {announcement.time}
                    </div>
                    <p className="text-sm">{announcement.message}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Contest Rules */}
            <section className="bg-card rounded-lg border border-border p-6" aria-labelledby="rules-heading">
              <h2 id="rules-heading" className="text-xl font-bold mb-4">
                Contest Rules
              </h2>
              <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                <li>Each problem has a point value</li>
                <li>Wrong submissions add penalty time</li>
                <li>Solutions are tested after the contest</li>
                <li>Plagiarism is strictly prohibited</li>
                <li>Use only allowed programming languages</li>
              </ul>
            </section>

            {/* Your Progress */}
            <section className="bg-card rounded-lg border border-border p-6" aria-labelledby="progress-heading">
              <h2 id="progress-heading" className="text-xl font-bold mb-4">
                Your Progress
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Problems Solved</span>
                  <span className="font-bold text-[#10B981]">0 / 4</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Score</span>
                  <span className="font-bold">0 points</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Current Rank</span>
                  <span className="font-bold text-muted-foreground">Not Ranked</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Submissions</span>
                  <span className="font-bold">0</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
