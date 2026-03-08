export type UserRole = 'admin' | 'superadmin' | 'parent' | 'volunteer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export interface ClassItem {
  id: string;
  name: string;
  time: string;
  endTime: string;
  volunteer: string;
  room: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  attendees: number;
  maxAttendees: number;
  category: 'education' | 'therapy' | 'sports' | 'events';
}

export interface Student {
  id: string;
  name: string;
  grade: string;
  avatar?: string;
  attendance: number;
  parentName: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'system' | 'event' | 'general';
  isRead?: boolean;
}
