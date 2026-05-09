import React from 'react';
import { Trophy, Medal } from 'lucide-react';
import { Header } from '../components/Header';

interface LeaderboardEntry {
  rank: number;
  username: string;
  totalScore: number;
  problemScores: { problem: string; score: number; attempts: number; time: string }[];
  penalty: number;
}

export function LeaderboardPage() {
  // Mock leaderboard data
  const leaderboard: LeaderboardEntry[] = [
    {
      rank: 1,
      username: 'tourist',
      totalScore: 400,
      problemScores: [
        { problem: 'A', score: 100, attempts: 1, time: '00:03:45' },
        { problem: 'B', score: 100, attempts: 1, time: '00:12:23' },
        { problem: 'C', score: 100, attempts: 2, time: '00:45:12' },
        { problem: 'D', score: 100, attempts: 1, time: '01:23:45' },
      ],
      penalty: 10,
    },
    {
      rank: 2,
      username: 'jiangly',
      totalScore: 400,
      problemScores: [
        { problem: 'A', score: 100, attempts: 1, time: '00:04:12' },
        { problem: 'B', score: 100, attempts: 1, time: '00:15:34' },
        { problem: 'C', score: 100, attempts: 1, time: '00:52:18' },
        { problem: 'D', score: 100, attempts: 2, time: '01:35:22' },
      ],
      penalty: 20,
    },
    {
      rank: 3,
      username: 'Benq',
      totalScore: 300,
      problemScores: [
        { problem: 'A', score: 100, attempts: 1, time: '00:05:23' },
        { problem: 'B', score: 100, attempts: 2, time: '00:18:45' },
        { problem: 'C', score: 100, attempts: 1, time: '00:48:12' },
        { problem: 'D', score: 0, attempts: 3, time: '-' },
      ],
      penalty: 30,
    },
    {
      rank: 4,
      username: 'Um_nik',
      totalScore: 300,
      problemScores: [
        { problem: 'A', score: 100, attempts: 1, time: '00:03:56' },
        { problem: 'B', score: 100, attempts: 1, time: '00:14:28' },
        { problem: 'C', score: 100, attempts: 3, time: '00:56:34' },
        { problem: 'D', score: 0, attempts: 2, time: '-' },
      ],
      penalty: 40,
    },
    {
      rank: 5,
      username: 'ksun48',
      totalScore: 300,
      problemScores: [
        { problem: 'A', score: 100, attempts: 1, time: '00:06:12' },
        { problem: 'B', score: 100, attempts: 1, time: '00:19:45' },
        { problem: 'C', score: 100, attempts: 1, time: '01:02:18' },
        { problem: 'D', score: 0, attempts: 1, time: '-' },
      ],
      penalty: 20,
    },
  ];

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'bg-yellow-500 text-white';
    if (rank === 2) return 'bg-gray-300 text-gray-800';
    if (rank === 3) return 'bg-orange-600 text-white';
    return 'bg-muted text-muted-foreground';
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="h-8 w-8 text-[#FF6B6B]" aria-hidden="true" />
            <h1 className="text-4xl font-bold">Live Standings</h1>
          </div>
          <p className="text-muted-foreground">
            Codeforces Round #925 (Div. 2) - Real-time Rankings
          </p>
        </div>

        {/* Contest Info */}
        <div className="bg-card rounded-lg border border-border p-6 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <div>
                <div className="text-sm text-muted-foreground">Time Remaining</div>
                <div className="text-2xl font-bold text-[#FF6B6B]">01:23:45</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Total Participants</div>
                <div className="text-2xl font-bold">12,453</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Problems</div>
                <div className="text-2xl font-bold">4</div>
              </div>
            </div>
            <div className="px-4 py-2 bg-[#10B981]/10 text-[#10B981] rounded-md font-medium">
              Live Updates
            </div>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full" role="table" aria-label="Contest leaderboard">
              <thead className="bg-muted border-b border-border">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left font-medium sticky left-0 bg-muted">
                    Rank
                  </th>
                  <th scope="col" className="px-6 py-4 text-left font-medium sticky left-20 bg-muted">
                    Participant
                  </th>
                  <th scope="col" className="px-6 py-4 text-center font-medium">
                    Score
                  </th>
                  <th scope="col" className="px-6 py-4 text-center font-medium">
                    Penalty
                  </th>
                  <th scope="col" className="px-6 py-4 text-center font-medium">
                    A
                  </th>
                  <th scope="col" className="px-6 py-4 text-center font-medium">
                    B
                  </th>
                  <th scope="col" className="px-6 py-4 text-center font-medium">
                    C
                  </th>
                  <th scope="col" className="px-6 py-4 text-center font-medium">
                    D
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {leaderboard.map((entry) => (
                  <tr key={entry.rank} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 sticky left-0 bg-card">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${getRankColor(entry.rank)}`}
                        aria-label={`Rank ${entry.rank}`}
                      >
                        {entry.rank <= 3 ? (
                          <Medal className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          entry.rank
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 sticky left-20 bg-card">
                      <span className="font-medium">{entry.username}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-lg font-bold text-[#1E56A0]">
                        {entry.totalScore}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-muted-foreground">
                      {entry.penalty}
                    </td>
                    {entry.problemScores.map((problemScore) => (
                      <td key={problemScore.problem} className="px-6 py-4">
                        {problemScore.score > 0 ? (
                          <div className="text-center">
                            <div className="text-sm font-medium text-[#10B981]">
                              +{problemScore.attempts > 1 ? ` (${problemScore.attempts - 1})` : ''}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {problemScore.time}
                            </div>
                          </div>
                        ) : problemScore.attempts > 0 ? (
                          <div className="text-center text-[#EF4444] text-sm">
                            -{problemScore.attempts}
                          </div>
                        ) : (
                          <div className="text-center text-muted-foreground text-sm">
                            -
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 bg-card rounded-lg border border-border p-6">
          <h2 className="font-bold mb-4">Legend</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-[#10B981] font-medium">+</span>
              <span className="text-muted-foreground">Problem solved</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#10B981] font-medium">+ (n)</span>
              <span className="text-muted-foreground">
                Solved with n incorrect attempts
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#EF4444] font-medium">-n</span>
              <span className="text-muted-foreground">
                n incorrect attempts, not yet solved
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground font-medium">-</span>
              <span className="text-muted-foreground">Not attempted</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
