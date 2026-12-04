import { useEffect, useMemo, useState } from 'react';
import initialSpots from './data/spots.json';
import { Campus, CrowdLevel, NoiseLevel, StudySpot } from './types';
import { Navbar } from './components/Navbar';
import { FilterBar } from './components/FilterBar';
import { SpotCard } from './components/SpotCard';
import { SpotModal } from './components/SpotModal';

export default function App() {
  const [spots, setSpots] = useState<StudySpot[]>(initialSpots as StudySpot[]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCampus, setSelectedCampus] = useState<Campus | 'All'>('All');
  const [selectedNoise, setSelectedNoise] = useState<NoiseLevel | 'All'>('All');
  const [requireOutlets, setRequireOutlets] = useState(false);
  const [requireWhiteboards, setRequireWhiteboards] = useState(false);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [activeSpotId, setActiveSpotId] = useState<string | null>(null);

  // Persist bookmarked spot IDs in localStorage
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    const stored = localStorage.getItem('scarlet-spots-saved');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('scarlet-spots-saved', JSON.stringify(savedIds));
  }, [savedIds]);

  const toggleSaveSpot = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleUpdateCrowd = (id: string, newCrowd: CrowdLevel) => {
    setSpots((prev) =>
      prev.map((spot) => (spot.id === id ? { ...spot, crowdLevel: newCrowd } : spot))
    );
  };

  const filteredSpots = useMemo(() => {
    return spots.filter((spot) => {
      if (showSavedOnly && !savedIds.includes(spot.id)) return false;
      if (selectedCampus !== 'All' && spot.campus !== selectedCampus) return false;
      if (selectedNoise !== 'All' && spot.noiseLevel !== selectedNoise) return false;
      if (requireOutlets && !spot.hasOutlets) return false;
      if (requireWhiteboards && !spot.hasWhiteboards) return false;

      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = spot.name.toLowerCase().includes(q);
        const matchesDesc = spot.description.toLowerCase().includes(q);
        const matchesTip = spot.proTip.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesTip) return false;
      }

      return true;
    });
  }, [
    spots,
    showSavedOnly,
    savedIds,
    selectedCampus,
    selectedNoise,
    requireOutlets,
    requireWhiteboards,
    searchQuery,
  ]);

  const activeSpot = spots.find((s) => s.id === activeSpotId) || null;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar
        savedCount={savedIds.length}
        showSavedOnly={showSavedOnly}
        onToggleSavedOnly={() => setShowSavedOnly((prev) => !prev)}
      />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Hero Intro */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Find your ideal study space on campus.
          </h2>
          <p className="mt-1 text-slate-600">
            Filter Rutgers study spots by campus, noise level, outlets, and live crowd reports.
          </p>
        </div>

        {/* Filters */}
        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCampus={selectedCampus}
          onCampusChange={setSelectedCampus}
          selectedNoise={selectedNoise}
          onNoiseChange={setSelectedNoise}
          requireOutlets={requireOutlets}
          onToggleOutlets={() => setRequireOutlets((prev) => !prev)}
          requireWhiteboards={requireWhiteboards}
          onToggleWhiteboards={() => setRequireWhiteboards((prev) => !prev)}
        />

        {/* Results Count */}
        <div className="mt-6 mb-4 flex items-center justify-between text-sm text-slate-500">
          <span>
            Showing <strong className="text-slate-900">{filteredSpots.length}</strong> study{' '}
            {filteredSpots.length === 1 ? 'spot' : 'spots'}
          </span>
          {(selectedCampus !== 'All' ||
            selectedNoise !== 'All' ||
            requireOutlets ||
            requireWhiteboards ||
            searchQuery ||
            showSavedOnly) && (
            <button
              onClick={() => {
                setSelectedCampus('All');
                setSelectedNoise('All');
                setRequireOutlets(false);
                setRequireWhiteboards(false);
                setSearchQuery('');
                setShowSavedOnly(false);
              }}
              className="font-medium text-[#CC0033] hover:underline"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Grid of Cards */}
        {filteredSpots.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredSpots.map((spot) => (
              <SpotCard
                key={spot.id}
                spot={spot}
                isSaved={savedIds.includes(spot.id)}
                onToggleSave={toggleSaveSpot}
                onSelect={(s) => setActiveSpotId(s.id)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <p className="text-lg font-semibold text-slate-800">No study spots match those filters</p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing a few filters or searching for a different campus.
            </p>
          </div>
        )}
      </main>

      {/* Detail & Crowd Check-in Modal */}
      <SpotModal
        spot={activeSpot}
        onClose={() => setActiveSpotId(null)}
        onUpdateCrowd={handleUpdateCrowd}
      />
    </div>
  );
}