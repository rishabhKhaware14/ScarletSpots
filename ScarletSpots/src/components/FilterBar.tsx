import { Search, Plug, Presentation, Volume2 } from 'lucide-react';
import { Campus, NoiseLevel } from '../types';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedCampus: Campus | 'All';
  onCampusChange: (campus: Campus | 'All') => void;
  selectedNoise: NoiseLevel | 'All';
  onNoiseChange: (noise: NoiseLevel | 'All') => void;
  requireOutlets: boolean;
  onToggleOutlets: () => void;
  requireWhiteboards: boolean;
  onToggleWhiteboards: () => void;
}

const CAMPUSES: (Campus | 'All')[] = [
  'All',
  'College Ave',
  'Busch',
  'Livingston',
  'Cook/Douglass',
];

const NOISE_LEVELS: (NoiseLevel | 'All')[] = [
  'All',
  'Silent',
  'Quiet',
  'Moderate',
  'Loud',
];

export function FilterBar({
  searchQuery,
  onSearchChange,
  selectedCampus,
  onCampusChange,
  selectedNoise,
  onNoiseChange,
  requireOutlets,
  onToggleOutlets,
  requireWhiteboards,
  onToggleWhiteboards,
}: FilterBarProps) {
  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search libraries, buildings, or tips (e.g., Alexander, carrels, coffee)..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#CC0033] focus:bg-white focus:ring-2 focus:ring-[#CC0033]/20 focus:outline-none"
        />
      </div>

      {/* Campus Tabs */}
      <div className="flex flex-wrap gap-2">
        {CAMPUSES.map((campus) => (
          <button
            key={campus}
            onClick={() => onCampusChange(campus)}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
              selectedCampus === campus
                ? 'bg-[#CC0033] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            {campus === 'All' ? 'All Campuses' : campus}
          </button>
        ))}
      </div>

      {/* Secondary Filters: Noise & Amenities */}
      <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3">
        <div className="flex items-center gap-2">
          <Volume2 className="h-4 w-4 text-slate-400" />
          <select
            value={selectedNoise}
            onChange={(e) => onNoiseChange(e.target.value as NoiseLevel | 'All')}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-[#CC0033] focus:outline-none"
          >
            {NOISE_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level === 'All' ? 'Any Noise Level' : `Noise: ${level}`}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={onToggleOutlets}
          className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
            requireOutlets
              ? 'border-[#CC0033] bg-red-50 text-[#CC0033]'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Plug className="h-4 w-4" />
          <span>Outlets</span>
        </button>

        <button
          onClick={onToggleWhiteboards}
          className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
            requireWhiteboards
              ? 'border-[#CC0033] bg-red-50 text-[#CC0033]'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Presentation className="h-4 w-4" />
          <span>Whiteboards</span>
        </button>
      </div>
    </div>
  );
}