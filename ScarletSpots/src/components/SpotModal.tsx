import { Bus, Clock, Lightbulb, MapPin, Plug, Presentation, Users, Volume2, X } from 'lucide-react';
import { CrowdLevel, StudySpot } from '../types';

interface SpotModalProps {
  spot: StudySpot | null;
  onClose: () => void;
  onUpdateCrowd: (id: string, newCrowd: CrowdLevel) => void;
}

const CROWD_OPTIONS: CrowdLevel[] = ['Empty', 'Moderate', 'Busy', 'Packed'];

export function SpotModal({ spot, onClose, onUpdateCrowd }: SpotModalProps) {
  if (!spot) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1 rounded-md bg-red-50 px-2.5 py-1 text-xs font-semibold text-[#CC0033]">
              <MapPin className="h-3 w-3" />
              {spot.campus} • {spot.building}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">{spot.name}</h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">{spot.description}</p>

        {/* Student Pro Tip Box */}
        <div className="mt-4 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-950">
          <Lightbulb className="h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <span className="font-semibold">Scarlet Pro Tip: </span>
            {spot.proTip}
          </div>
        </div>

        {/* Details Grid */}
        <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3">
            <Clock className="h-4 w-4 text-slate-500" />
            <div>
              <p className="text-xs text-slate-500">Hours</p>
              <p className="font-medium text-slate-900">{spot.hours}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3">
            <Volume2 className="h-4 w-4 text-slate-500" />
            <div>
              <p className="text-xs text-slate-500">Noise Level</p>
              <p className="font-medium text-slate-900">{spot.noiseLevel}</p>
            </div>
          </div>

          <div className="col-span-2 flex items-center gap-2 rounded-xl bg-slate-50 p-3">
            <Bus className="h-4 w-4 shrink-0 text-[#CC0033]" />
            <div>
              <p className="text-xs text-slate-500">Nearest Bus Stop</p>
              <p className="font-medium text-slate-900">{spot.nearestBusStop}</p>
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="mt-4 flex gap-4 text-sm text-slate-700">
          <span className={spot.hasOutlets ? 'font-medium text-emerald-700' : 'text-slate-400 line-through'}>
            <Plug className="mr-1 inline h-4 w-4" />
            Power Outlets
          </span>
          <span className={spot.hasWhiteboards ? 'font-medium text-emerald-700' : 'text-slate-400 line-through'}>
            <Presentation className="mr-1 inline h-4 w-4" />
            Whiteboards
          </span>
        </div>

        {/* Interactive Live Crowd Reporter */}
        <div className="mt-6 border-t border-slate-100 pt-4">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <Users className="h-3.5 w-3.5" />
            <span>Here right now? Update crowd level:</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {CROWD_OPTIONS.map((level) => (
              <button
                key={level}
                onClick={() => onUpdateCrowd(spot.id, level)}
                className={`rounded-lg py-2 text-xs font-semibold transition ${
                  spot.crowdLevel === level
                    ? 'bg-[#CC0033] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}