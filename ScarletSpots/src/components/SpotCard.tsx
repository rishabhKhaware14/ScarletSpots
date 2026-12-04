import { Bookmark, Clock, MapPin, Plug, Presentation, Users, Volume2 } from 'lucide-react';
import { CrowdLevel, StudySpot } from '../types';

interface SpotCardProps {
  spot: StudySpot;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelect: (spot: StudySpot) => void;
}

const CROWD_STYLES: Record<CrowdLevel, string> = {
  Empty: 'bg-emerald-100 text-emerald-800',
  Moderate: 'bg-amber-100 text-amber-800',
  Busy: 'bg-orange-100 text-orange-800',
  Packed: 'bg-red-100 text-red-800',
};

export function SpotCard({ spot, isSaved, onToggleSave, onSelect }: SpotCardProps) {
  return (
    <div
      onClick={() => onSelect(spot)}
      className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
    >
      <div>
        {/* Top Row: Campus Pill & Save Button */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
            <MapPin className="h-3 w-3 text-[#CC0033]" />
            {spot.campus}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(spot.id);
            }}
            aria-label={isSaved ? 'Remove from saved' : 'Save study spot'}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-[#CC0033]"
          >
            <Bookmark
              className={`h-5 w-5 ${isSaved ? 'fill-[#CC0033] text-[#CC0033]' : ''}`}
            />
          </button>
        </div>

        {/* Title & Description */}
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#CC0033]">
          {spot.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">{spot.description}</p>

        {/* Status Badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${CROWD_STYLES[spot.crowdLevel]}`}
          >
            <Users className="h-3 w-3" />
            {spot.crowdLevel}
          </span>

          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
            <Volume2 className="h-3 w-3" />
            {spot.noiseLevel}
          </span>
        </div>
      </div>

      {/* Footer: Amenities & Hours */}
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
        <div className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          <span>{spot.hours}</span>
        </div>

        <div className="flex items-center gap-2">
          {spot.hasOutlets && (
            <span title="Power outlets available" className="text-slate-700">
              <Plug className="h-4 w-4" />
            </span>
          )}
          {spot.hasWhiteboards && (
            <span title="Whiteboards available" className="text-slate-700">
              <Presentation className="h-4 w-4" />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}