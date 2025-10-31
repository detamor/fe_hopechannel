// User and Auth Types
export type UserRole = 
  | 'VP President'
  | 'Director President'
  | 'Program Manager'
  | 'Distribution Manager'
  | 'HR Manager'
  | 'HR'
  | 'Manager Program'
  | 'Producer'
  | 'Kreatif'
  | 'Design Grafis'
  | 'Promosi'
  | 'Produksi'
  | 'Editor'
  | 'Music Arranger'
  | 'Creative'
  | 'Production'
  | 'Broadcasting Manager'
  | 'General Affairs'
  | 'Admin'
  | 'Supervisor'
  | 'Staf';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  department?: string;
  position?: string;
  avatar?: string;
  isActive: boolean;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

// Employee Types
export interface Employee {
  id: string;
  nik: string;
  nip: string;
  fullName: string;
  email: string;
  phone: string;
  gender: 'Laki-laki' | 'Perempuan';
  dateOfBirth: string;
  placeOfBirth: string;
  maritalStatus: string;
  address: string;
  position: string;
  department: string;
  startDate: string;
  employmentStatus: string;
  education: string;
  salary: {
    basic: number;
    allowances: number;
    bonus: number;
  };
  avatar?: string;
}

// Leave Types
export interface LeaveQuota {
  type: string;
  total: number;
  used: number;
  remaining: number;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  contactDuringLeave: string;
  workHandover: string;
  signature?: string;
  approverSignature?: string;
  approverResponse?: string;
  createdAt: string;
}

// Attendance Types
export interface Attendance {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  status: 'Hadir' | 'Terlambat' | 'Pulang Cepat' | 'Absen' | 'Cuti' | 'Sakit';
  method?: 'QR' | 'Face' | 'Proximity';
}

// Program Types
export interface Program {
  id: string;
  title: string;
  description: string;
  genre: string;
  status: 'Draft' | 'Review' | 'Approved' | 'Production' | 'Completed';
  manager: string;
  team: string[];
  startDate: string;
  estimatedDuration: string;
  budget: number;
}

export interface Episode {
  id: string;
  programId: string;
  title: string;
  episodeNumber: number;
  theme: string;
  duration: string;
  status: 'Draft' | 'Review' | 'Production' | 'Ready';
  segments: string[];
}

// Holiday Types
export interface Holiday {
  id: string;
  date: string;
  name: string;
  description: string;
  type: 'Nasional' | 'Perusahaan';
}
