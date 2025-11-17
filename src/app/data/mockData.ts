// src/app/data/mockData.ts

export interface Volunteer {
  id: number;
  name: string;
  specialty: string;
  city: string;
  availability: string[];
  email: string;
}

export interface Shift {
  id: number;
  clinicName: string;
  city: string;
  specialty: string;
  dayOfWeek: string;
  time: string;
  date: string;
}

export const initialVolunteers: Volunteer[] = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    specialty: "Cardiology",
    city: "Chicago",
    availability: ["Monday", "Tuesday", "Wednesday"],
    email: "sarah.chen@email.com"
  },
  {
    id: 2,
    name: "Dr. Michael Rodriguez",
    specialty: "Pediatrics",
    city: "Chicago",
    availability: ["Tuesday", "Thursday", "Friday"],
    email: "m.rodriguez@email.com"
  },
  {
    id: 3,
    name: "Dr. Emily Thompson",
    specialty: "Emergency Medicine",
    city: "Austin",
    availability: ["Monday", "Wednesday", "Friday"],
    email: "emily.t@email.com"
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    specialty: "Cardiology",
    city: "Austin",
    availability: ["Monday", "Tuesday", "Thursday"],
    email: "james.w@email.com"
  },
  {
    id: 5,
    name: "Dr. Aisha Patel",
    specialty: "Pediatrics",
    city: "Chicago",
    availability: ["Wednesday", "Thursday", "Friday"],
    email: "aisha.patel@email.com"
  },
  {
    id: 6,
    name: "Dr. Robert Lee",
    specialty: "Emergency Medicine",
    city: "Chicago",
    availability: ["Monday", "Tuesday", "Friday"],
    email: "robert.lee@email.com"
  }
];

export const initialShifts: Shift[] = [
  {
    id: 1,
    clinicName: "Chicago Community Health Center",
    city: "Chicago",
    specialty: "Cardiology",
    dayOfWeek: "Monday",
    time: "9:00 AM - 5:00 PM",
    date: "Nov 18, 2025"
  },
  {
    id: 2,
    clinicName: "Austin Family Clinic",
    city: "Austin",
    specialty: "Pediatrics",
    dayOfWeek: "Tuesday",
    time: "2:00 PM - 10:00 PM",
    date: "Nov 19, 2025"
  },
  {
    id: 3,
    clinicName: "Chicago Emergency Care",
    city: "Chicago",
    specialty: "Emergency Medicine",
    dayOfWeek: "Wednesday",
    time: "7:00 AM - 3:00 PM",
    date: "Nov 20, 2025"
  }
];