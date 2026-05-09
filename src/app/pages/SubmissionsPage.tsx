import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { RefreshCw, Filter } from 'lucide-react';
import { recentSubmissions, currentUser } from '../data/mockData';
import { Header } from '../components/Header';
import { StatusBadge } from '../components/StatusBadge';
import { formatDistanceToNow } from 'date-fns';

export function SubmissionsPage() {
  const [submissions, setSubmissions] = useState(recentSubmissions);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [filter, setFilter] = useState<'all' | 'mine'>('all');

  // Simulate real-time updates
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      setSubmissions((prev) =>
        prev.map((sub) => {
          if (sub.verdict === 'Running') {
            // Randomly change to AC or WA
            return {
              ...sub,
              verdict: Math.random() > 0.5 ? 'AC' : 'WA',
              time: Math.random() > 0.5 ? '124ms' : '1523ms',
              memory: '4096KB',
            };
          }
          if (sub.verdict === 'In Queue') {
            return { ...sub, verdict: 'Running' };
          }
          return sub;
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const filteredSubmissions =
    filter === 'mine'
      ? submissions.filter((s) => s.userId === currentUser.id)
      : submissions;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Submissions</h1>
          <p className="text-muted-foreground">
            Track your code submissions and their verdicts in real-time
          </p>
        </div>

        {/* Controls */}
        <div className="bg-card rounded-lg border border-border p-4 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Auto-refresh toggle */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoRefresh}
                  onChange={(e) => setAutoRefresh(e.target.checked)}
                  className="w-4 h-4 text-[#1E56A0] border-gray-300 rounded focus:ring-[#1E56A0]"
                  aria-label="Enable auto-refresh"
                />
                <RefreshCw
                  className={`h-4 w-4 ${autoRefresh ? 'text-[#1E56A0]' : 'text-muted-foreground'}`}
                  aria-hidden="true"
                />
                <span className="text-sm font-medium">Auto-refresh</span>
              </label>

              {/* Filter */}
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as 'all' | 'mine')}
                  className="px-3 py-1 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  aria-label="Filter submissions"
                >
                  <option value="all">All Submissions</option>
                  <option value="mine">My Submissions</option>
                </select>
              </div>
            </div>

            <div className="text-sm text-muted-foreground">
              {filteredSubmissions.length} submission(s)
            </div>
          </div>
        </div>

        {/* Submissions Table */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full" role="table" aria-label="Submissions list">
              <thead className="bg-muted border-b border-border">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left font-medium">
                    ID
                  </th>
                  <th scope="col" className="px-6 py-4 text-left font-medium">
                    When
                  </th>
                  <th scope="col" className="px-6 py-4 text-left font-medium">
                    User
                  </th>
                  <th scope="col" className="px-6 py-4 text-left font-medium">
                    Problem
                  </th>
                  <th scope="col" className="px-6 py-4 text-left font-medium">
                    Language
                  </th>
                  <th scope="col" className="px-6 py-4 text-left font-medium">
                    Verdict
                  </th>
                  <th scope="col" className="px-6 py-4 text-left font-medium">
                    Time
                  </th>
                  <th scope="col" className="px-6 py-4 text-left font-medium">
                    Memory
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredSubmissions.length > 0 ? (
                  filteredSubmissions.map((submission) => (
                    <tr
                      key={submission.id}
                      className="hover:bg-muted/50 transition-colors"
                    >
                      <td className="px-6 py-4 font-mono text-sm text-muted-foreground">
                        #{submission.id}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {formatDistanceToNow(submission.submittedAt, {
                          addSuffix: true,
                        })}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`font-medium ${
                            submission.userId === currentUser.id
                              ? 'text-[#1E56A0]'
                              : ''
                          }`}
                        >
                          {submission.username}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Link
                          to={`/problems/${submission.problemId}`}
                          className="hover:text-[#1E56A0] transition-colors"
                        >
                          {submission.problemName}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {submission.language}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge verdict={submission.verdict} />
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {submission.time}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {submission.memory}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-6 py-12 text-center text-muted-foreground"
                    >
                      No submissions found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 bg-card rounded-lg border border-border p-6">
          <h2 className="font-bold mb-4">Verdict Codes</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <StatusBadge verdict="AC" />
              <span className="text-muted-foreground">Accepted</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge verdict="WA" />
              <span className="text-muted-foreground">Wrong Answer</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge verdict="TLE" />
              <span className="text-muted-foreground">Time Limit Exceeded</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge verdict="MLE" />
              <span className="text-muted-foreground">Memory Limit Exceeded</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge verdict="CE" />
              <span className="text-muted-foreground">Compilation Error</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge verdict="RE" />
              <span className="text-muted-foreground">Runtime Error</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge verdict="Running" />
              <span className="text-muted-foreground">Currently Running</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge verdict="In Queue" />
              <span className="text-muted-foreground">Waiting in Queue</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
