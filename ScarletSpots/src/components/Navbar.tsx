import { BookOpen, Bookmark } from 'lucide-react';

interface NavbarProps {
  savedCount: number;
  showSavedOnly: boolean;
  onToggleSavedOnly: () => void;
}

export function Navbar({ savedCount, showSavedOnly, onToggleSavedOnly }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#CC0033] text-white shadow-sm">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Scarlet <span className="text-[#CC0033]">Spots</span>
            </h1>
            <p className="text-xs text-slate-500">Rutgers–New Brunswick Study Finder</p>
          </div>
        </div>

        <button
          onClick={onToggleSavedOnly}
          className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
            showSavedOnly
              ? 'bg-[#CC0033] text-white shadow-sm'
              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${showSavedOnly ? 'fill-current' : ''}`} />
          <span>Saved ({savedCount})</span>
        </button>
      </div>
    </header>
  );
}