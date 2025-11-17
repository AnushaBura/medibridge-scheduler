// src/app/shift/[id]/page.tsx
"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { shifts, volunteers } from "../data/mockData"; // from src/app/shift/[id] -> up 3 -> src/data
import { topMatchesForShift } from "../lib/matching";   // from src/app/shift/[id] -> up 3 -> src/lib
import VolunteerCard from "../components/VolunteerCard"; // from src/app/shift/[id] -> up 3 -> src/components

export default function ShiftDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const shift = shifts.find(s => s.id === id);
  if (!shift) {
    return (
      <div className="p-6">
        <p>Shift not found.</p>
        <button onClick={() => router.push("/")} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
          Back
        </button>
      </div>
    );
  }

  const matches = topMatchesForShift(shift, volunteers);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <button onClick={() => router.push("/")} className="text-blue-600 mb-4">← Back</button>

      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <h2 className="text-2xl font-semibold text-blue-700">{shift.clinicName}</h2>
        <p className="text-gray-600">{shift.description}</p>
        <p className="text-gray-500 mt-2">Specialty: {shift.specialtyNeeded} | City: {shift.city}</p>
      </div>

      <h3 className="text-lg font-semibold mb-3">Top 3 Matches</h3>
      <div className="grid gap-3">
        {matches.map(m => (
          <VolunteerCard key={m.volunteer.id} item={m} />
        ))}
      </div>
    </div>
  );
}
