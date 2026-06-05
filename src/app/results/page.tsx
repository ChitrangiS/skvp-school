'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Award, TrendingUp, BookOpen } from 'lucide-react';
import { searchResults } from '@/lib/api';
import type { Result } from '@/types';

export default function ResultsPage() {
  const [query, setQuery] = useState('');
  const [year, setYear] = useState<number | undefined>(undefined);
  const [results, setResults] = useState<Result[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    try {
      const data = await searchResults(query, year);
      setResults(data || []);
    } catch {
      setResults([]);
    }
    setHasSearched(true);
    setIsSearching(false);
  };

  return (
    <div>
      <section className="gradient-primary py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Results
            </h1>
            <p className="text-white/80 text-lg">Search for student results</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Search Form */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-8">
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      className="input-field pl-10"
                      placeholder="Search by Roll Number or Name..."
                    />
                  </div>
                </div>
                <select
                  value={year || ''}
                  onChange={(e) => setYear(e.target.value ? Number(e.target.value) : undefined)}
                  className="input-field"
                >
                  <option value="">All Years</option>
                  {[2026, 2025, 2024, 2023, 2022, 2021, 2020].map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
              <button type="submit" disabled={isSearching} className="btn-primary w-full md:w-auto">
                {isSearching ? 'Searching...' : 'Search Results'}
              </button>
            </form>
          </div>

          {/* Results */}
          {hasSearched && results.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <Award size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-semibold mb-2">No Results Found</h3>
              <p>Try searching with a different roll number or name.</p>
            </div>
          )}

          {results.length > 0 && (
            <div className="space-y-4">
              <p className="text-sm text-gray-500">{results.length} result(s) found</p>
              {results.map((result, i) => (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="card p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl bg-primary-100 flex items-center justify-center overflow-hidden shrink-0">
                      {result.photo_url ? (
                        <img src={result.photo_url} alt={result.student_name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xl font-bold text-primary-600">{result.student_name.charAt(0)}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{result.student_name}</h3>
                          <p className="text-sm text-gray-500">
                            Roll No: {result.roll_number} | Class: {result.class}
                            {result.stream && ` | Stream: ${result.stream}`}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary-600">{result.percentage}%</div>
                          <div className="text-sm text-gray-500">Year: {result.year}</div>
                        </div>
                      </div>
                      {result.grade && (
                        <div className="mt-2">
                          <span className="badge bg-green-100 text-green-800">Grade: {result.grade}</span>
                        </div>
                      )}
                      {result.rank && (
                        <p className="text-sm text-accent-600 mt-1">Rank: #{result.rank}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
