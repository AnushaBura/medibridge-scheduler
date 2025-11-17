// src/app/components/ShiftCard.tsx

import { Shift } from '../data/mockData';
import { MatchResult } from '../lib/matching';

interface ShiftCardProps {
  shift: Shift;
  matches: MatchResult[];
  onEdit: (shift: Shift) => void;
  onDelete: (id: number) => void;
}

export default function ShiftCard({ shift, matches, onEdit, onDelete }: ShiftCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-bold text-lg text-blue-900">{shift.clinicName}</h3>
          <p className="text-sm text-gray-600">{shift.city}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(shift)}
            className="text-blue-600 hover:text-blue-800 text-sm"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(shift.id)}
            className="text-red-600 hover:text-red-800 text-sm"
          >
            Delete
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-2 text-sm mb-4">
        <div>
          <span className="font-medium text-gray-700">Specialty:</span>
          <span className="ml-1">{shift.specialty}</span>
        </div>
        <div>
          <span className="font-medium text-gray-700">Day:</span>
          <span className="ml-1">{shift.dayOfWeek}</span>
        </div>
        <div>
          <span className="font-medium text-gray-700">Time:</span>
          <span className="ml-1">{shift.time}</span>
        </div>
        <div>
          <span className="font-medium text-gray-700">Date:</span>
          <span className="ml-1">{shift.date}</span>
        </div>
      </div>

      <div className="border-t pt-3">
        <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
          <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded mr-2">
            Top 3 Matches
          </span>
        </h4>
        <div className="space-y-2">
          {matches.map((match, idx) => (
            <div key={idx} className="bg-gray-50 rounded p-3 border border-gray-200">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-600 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full">
                      {idx + 1}
                    </span>
                    <span className="font-semibold text-gray-800">
                      {match.volunteer.name}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1 ml-8">
                    {match.volunteer.email}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2 ml-8">
                    {match.reasons.map((reason, ridx) => (
                      <span key={ridx} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                        ✓ {reason}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="ml-2">
                  <span className="bg-yellow-400 text-yellow-900 font-bold text-sm px-3 py-1 rounded-full">
                    {match.score} pts
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}