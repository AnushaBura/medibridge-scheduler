// src/app/components/VolunteerCard.tsx

import { Volunteer } from '../data/mockData';

interface VolunteerCardProps {
  volunteer: Volunteer;
  onEdit: (volunteer: Volunteer) => void;
  onDelete: (id: number) => void;
}

export default function VolunteerCard({ volunteer, onEdit, onDelete }: VolunteerCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-lg text-blue-900">{volunteer.name}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(volunteer)}
            className="text-blue-600 hover:text-blue-800 text-sm"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(volunteer.id)}
            className="text-red-600 hover:text-red-800 text-sm"
          >
            Delete
          </button>
        </div>
      </div>
      <div className="space-y-1 text-sm">
        <p className="text-gray-600">
          <span className="font-medium">Specialty:</span> {volunteer.specialty}
        </p>
        <p className="text-gray-600">
          <span className="font-medium">City:</span> {volunteer.city}
        </p>
        <p className="text-gray-600">
          <span className="font-medium">Email:</span> {volunteer.email}
        </p>
        <div className="mt-2">
          <span className="font-medium text-gray-700">Available:</span>
          <div className="flex flex-wrap gap-1 mt-1">
            {volunteer.availability.map((day, idx) => (
              <span key={idx} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                {day}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}