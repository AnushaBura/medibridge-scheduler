// src/app/page.tsx

'use client';

import { useState, useMemo } from 'react';
import { initialVolunteers, initialShifts, Volunteer, Shift } from './data/mockData';
import { findTopMatches } from './lib/matching';
import VolunteerCard from './components/VolunteerCard';
import ShiftCard from './components/ShiftCard';
import VolunteerForm from './components/VolunteerForm';
import ShiftForm from './components/ShiftForm';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'shifts' | 'volunteers'>('shifts');
  const [volunteers, setVolunteers] = useState<Volunteer[]>(initialVolunteers);
  const [shifts, setShifts] = useState<Shift[]>(initialShifts);
  const [showVolunteerForm, setShowVolunteerForm] = useState(false);
  const [showShiftForm, setShowShiftForm] = useState(false);
  const [editingVolunteer, setEditingVolunteer] = useState<Volunteer | null>(null);
  const [editingShift, setEditingShift] = useState<Shift | null>(null);

  // Calculate matches for all shifts
  const shiftsWithMatches = useMemo(() => {
    return shifts.map(shift => ({
      ...shift,
      matches: findTopMatches(volunteers, shift)
    }));
  }, [shifts, volunteers]);

  const handleSaveVolunteer = (volunteerData: Omit<Volunteer, 'id'> & { id?: number }) => {
    if (editingVolunteer && volunteerData.id) {
      setVolunteers(volunteers.map(v => 
        v.id === volunteerData.id ? { ...volunteerData, id: v.id } as Volunteer : v
      ));
    } else {
      setVolunteers([...volunteers, { ...volunteerData, id: Date.now() } as Volunteer]);
    }
    setShowVolunteerForm(false);
    setEditingVolunteer(null);
  };

  const handleSaveShift = (shiftData: Omit<Shift, 'id'> & { id?: number }) => {
    if (editingShift && shiftData.id) {
      setShifts(shifts.map(s => 
        s.id === shiftData.id ? { ...shiftData, id: s.id } as Shift : s
      ));
    } else {
      setShifts([...shifts, { ...shiftData, id: Date.now() } as Shift]);
    }
    setShowShiftForm(false);
    setEditingShift(null);
  };

  const handleEditVolunteer = (volunteer: Volunteer) => {
    setEditingVolunteer(volunteer);
    setShowVolunteerForm(true);
  };

  const handleEditShift = (shift: Shift) => {
    setEditingShift(shift);
    setShowShiftForm(true);
  };

  const handleDeleteVolunteer = (id: number) => {
    if (confirm('Are you sure you want to delete this volunteer?')) {
      setVolunteers(volunteers.filter(v => v.id !== id));
    }
  };

  const handleDeleteShift = (id: number) => {
    if (confirm('Are you sure you want to delete this shift?')) {
      setShifts(shifts.filter(s => s.id !== id));
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">MediBridge Scheduler</h1>
          <p className="text-blue-100 mt-1">Connecting Healthcare Volunteers with Communities</p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('shifts')}
            className={`px-6 py-3 rounded-t-lg font-medium transition-colors whitespace-nowrap ${
              activeTab === 'shifts'
                ? 'bg-white text-blue-600 shadow-md'
                : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
            }`}
          >
            📅 Open Shifts & Matches
          </button>
          <button
            onClick={() => setActiveTab('volunteers')}
            className={`px-6 py-3 rounded-t-lg font-medium transition-colors whitespace-nowrap ${
              activeTab === 'volunteers'
                ? 'bg-white text-blue-600 shadow-md'
                : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
            }`}
          >
            👨‍⚕️ Volunteers
          </button>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
          {activeTab === 'shifts' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Open Shifts</h2>
                <button
                  onClick={() => {
                    setEditingShift(null);
                    setShowShiftForm(true);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium flex items-center gap-2"
                >
                  <span className="text-xl">+</span> Post Shift
                </button>
              </div>

              {showShiftForm ? (
                <ShiftForm
                  shift={editingShift || undefined}
                  onSave={handleSaveShift}
                  onCancel={() => {
                    setShowShiftForm(false);
                    setEditingShift(null);
                  }}
                />
              ) : (
                <div className="space-y-4">
                  {shiftsWithMatches.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">
                      No shifts posted yet. Click &quot;Post Shift&quot; to add one.
                    </p>
                  ) : (
                    shiftsWithMatches.map(shift => (
                      <ShiftCard
                        key={shift.id}
                        shift={shift}
                        matches={shift.matches}
                        onEdit={handleEditShift}
                        onDelete={handleDeleteShift}
                      />
                    ))
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'volunteers' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Registered Volunteers</h2>
                <button
                  onClick={() => {
                    setEditingVolunteer(null);
                    setShowVolunteerForm(true);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium flex items-center gap-2"
                >
                  <span className="text-xl">+</span> Add Volunteer
                </button>
              </div>

              {showVolunteerForm ? (
                <VolunteerForm
                  volunteer={editingVolunteer || undefined}
                  onSave={handleSaveVolunteer}
                  onCancel={() => {
                    setShowVolunteerForm(false);
                    setEditingVolunteer(null);
                  }}
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {volunteers.length === 0 ? (
                    <p className="text-gray-500 col-span-full text-center py-8">
                      No volunteers registered yet. Click &quot;Add Volunteer&quot; to add one.
                    </p>
                  ) : (
                    volunteers.map(volunteer => (
                      <VolunteerCard
                        key={volunteer.id}
                        volunteer={volunteer}
                        onEdit={handleEditVolunteer}
                        onDelete={handleDeleteVolunteer}
                      />
                    ))
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="font-bold text-blue-900 mb-3">How Matching Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white p-4 rounded-md shadow-sm">
              <div className="font-semibold text-blue-700 mb-2">+2 Points</div>
              <p className="text-gray-700">Volunteer is available on the shift day</p>
            </div>
            <div className="bg-white p-4 rounded-md shadow-sm">
              <div className="font-semibold text-blue-700 mb-2">+1 Point</div>
              <p className="text-gray-700">Volunteer&apos;s specialty matches the shift</p>
            </div>
            <div className="bg-white p-4 rounded-md shadow-sm">
              <div className="font-semibold text-blue-700 mb-2">+1 Bonus</div>
              <p className="text-gray-700">Volunteer is in the same city</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}