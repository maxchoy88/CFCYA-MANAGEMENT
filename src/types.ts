export interface PlayerStats {
  pace: number;
  shooting: number;
  passing: number;
  dribbling: number;
  defending: number;
  physical: number;
}

export interface AttendanceRecord {
  date: string;
  status: string; // e.g., "present", "absent"
  school?: string; // used for coaches or general check-ins
}

export interface Player {
  id: string;
  name: string;
  category: string;
  primaryPosition: string;
  secondaryPosition: string;
  team: string; // school name
  parentName: string;
  phone: string;
  email: string;
  tin: string;
  stats: PlayerStats;
  image: string;
  attendance: number; // calculated rate
  attendedSessions: number;
  totalSessions: number;
  attendanceHistory: AttendanceRecord[];
  feeHistory: Record<string, boolean>; // e.g., { "2026-06": true }
  height?: string;
  weight?: string;
  coachComment?: string;
}

export interface Coach {
  id: string;
  name: string;
  role: string; // e.g., Head Coach, Assistant, GK Coach, Admin
  rank: string; // e.g., Director, Senior, Junior, Trainee
  rate: number; // rate per session
  phone: string;
  attendanceHistory: AttendanceRecord[];
  paymentHistory: Record<string, { status: 'paid' | 'unpaid' }>; // month key e.g., { "2026-06": { status: 'paid'} }
}

export interface CloudConfig {
  key: string;
  binId: string;
}

export interface ImgConfig {
  cloudName: string;
  uploadPreset: string;
}
