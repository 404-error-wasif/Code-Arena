import React, { useState } from 'react';
import { Link } from 'react-router';
import { Search, Filter } from 'lucide-react';
import { problems } from '../data/mockData';
import { Header } from '../components/Header';
import { DifficultyBadge } from '../components/DifficultyBadge';

export function ProblemArchive() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  // Get all unique tags
  const allTags = Array.from(new Set(problems.flatMap((p) => p.tags))).sort();

  // Filter problems
  const filteredProblems = problems.filter((problem) => {
    const matchesSearch =
      problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      problem.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty =
      selectedDifficulty === 'all' || problem.difficulty === selectedDifficulty;
    const matchesTag =
      selectedTag === 'all' || problem.tags.includes(selectedTag);
    return matchesSearch && matchesDifficulty && matchesTag;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Problem Archive</h1>
          <p className="text-muted-foreground">
            Browse and solve coding problems to improve your skills
          </p>
        </div>

        {/* Filters */}
        <section className="bg-card rounded-lg border border-border p-6 mb-6" aria-label="Problem filters">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="text"
                placeholder="Search problems..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                aria-label="Search problems"
              />
            </div>

            {/* Difficulty Filter */}
            <div className="relative">
              <Filter
                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none"
                aria-hidden="true"
              />
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer"
                aria-label="Filter by difficulty"
              >
                <option value="all">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            {/* Tag Filter */}
            <div className="relative">
              <Filter
                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none"
                aria-hidden="true"
              />
              <select
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer"
                aria-label="Filter by tag"
              >
                <option value="all">All Tags</option>
                {allTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Filters Summary */}
          {(searchQuery || selectedDifficulty !== 'all' || selectedTag !== 'all') && (
            <div className="mt-4 flex flex-wrap gap-2 items-center">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {searchQuery && (
                <span className="text-sm px-2 py-1 bg-[#1E56A0]/10 text-[#1E56A0] rounded">
                  Search: "{searchQuery}"
                </span>
              )}
              {selectedDifficulty !== 'all' && (
                <span className="text-sm px-2 py-1 bg-[#1E56A0]/10 text-[#1E56A0] rounded">
                  Difficulty: {selectedDifficulty}
                </span>
              )}
              {selectedTag !== 'all' && (
                <span className="text-sm px-2 py-1 bg-[#1E56A0]/10 text-[#1E56A0] rounded">
                  Tag: {selectedTag}
                </span>
              )}
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDifficulty('all');
                  setSelectedTag('all');
                }}
                className="text-sm text-[#FF6B6B] hover:underline"
              >
                Clear all
              </button>
            </div>
          )}
        </section>

        {/* Results Count */}
        <div className="mb-4 text-sm text-muted-foreground">
          Showing {filteredProblems.length} of {problems.length} problems
        </div>

        {/* Problems Table */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full" role="table" aria-label="Problem list">
              <thead className="bg-muted border-b border-border">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left font-medium">
                    Problem
                  </th>
                  <th scope="col" className="px-6 py-4 text-left font-medium">
                    Difficulty
                  </th>
                  <th scope="col" className="px-6 py-4 text-left font-medium">
                    Tags
                  </th>
                  <th scope="col" className="px-6 py-4 text-right font-medium">
                    Solved
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredProblems.length > 0 ? (
                  filteredProblems.map((problem) => (
                    <tr
                      key={problem.id}
                      className="hover:bg-muted/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <Link
                          to={`/problems/${problem.id}`}
                          className="flex items-center gap-3 hover:text-[#1E56A0] transition-colors"
                        >
                          <span className="font-bold text-muted-foreground">
                            {problem.code}.
                          </span>
                          <span className="font-medium">{problem.title}</span>
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <DifficultyBadge difficulty={problem.difficulty} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2 flex-wrap">
                          {problem.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded"
                            >
                              {tag}
                            </span>
                          ))}
                          {problem.tags.length > 3 && (
                            <span className="text-xs px-2 py-1 text-muted-foreground">
                              +{problem.tags.length - 3}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right text-muted-foreground">
                        {problem.solvedCount.toLocaleString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground">
                      No problems found matching your filters
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
