export type UserRole = "parent" | "volunteer";
export type UserStatus = "active" | "pending" | "blocked";

export interface MockUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  classes: string[];
  initials: string;
}

export interface MockStudent {
  id: string;
  firstName: string;
  lastName: string;
  initials: string;
  volunteer: string | null;
  classes: string[];
  attendance: number;
}

export interface MockClass {
  id: string;
  name: string;
  instructor: string;
  room: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  studentsCount: number;
  maxStudents: number;
  status: "active" | "planned" | "cancelled";
}

export interface MockAnnouncement {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  status: "active" | "draft" | "archived";
  priority: "high" | "normal" | "low";
  recipients: string;
}

export interface MockForumPost {
  id: string;
  title: string;
  author: string;
  authorRole: UserRole;
  date: string;
  replies: number;
  lastReply: string;
  category: string;
}

export interface MockScheduleEvent {
  id: string;
  className: string;
  instructor: string;
  room: string;
  startTime: string;
  endTime: string;
  dayOfWeek: number;
  status: "confirmed" | "pending" | "cancelled";
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function getInitials(first: string, last: string) {
  return first[0] + last[0];
}

// ---------------------------------------------------------------------------
// Mock data
// ---------------------------------------------------------------------------

export const mockUsers: MockUser[] = [
  {
    id: "u1",
    firstName: "Anna",
    lastName: "Kowalska",
    email: "anna.kowalska@email.pl",
    role: "parent",
    status: "active",
    classes: ["Matematyka", "Język polski"],
    initials: "AK",
  },
  {
    id: "u2",
    firstName: "Marek",
    lastName: "Nowak",
    email: "marek.nowak@email.pl",
    role: "volunteer",
    status: "active",
    classes: ["Matematyka", "Robotyka"],
    initials: "MN",
  },
  {
    id: "u3",
    firstName: "Piotr",
    lastName: "Zieliński",
    email: "piotr.zielinski@email.pl",
    role: "volunteer",
    status: "active",
    classes: ["Język angielski"],
    initials: "PZ",
  },
  {
    id: "u4",
    firstName: "Katarzyna",
    lastName: "Woźniak",
    email: "katarzyna.wozniak@email.pl",
    role: "parent",
    status: "pending",
    classes: [],
    initials: "KW",
  },
  {
    id: "u5",
    firstName: "Tomasz",
    lastName: "Lewandowski",
    email: "tomasz.lewandowski@email.pl",
    role: "parent",
    status: "blocked",
    classes: ["Plastyka"],
    initials: "TL",
  },
  {
    id: "u6",
    firstName: "Magdalena",
    lastName: "Kamińska",
    email: "magdalena.kaminska@email.pl",
    role: "volunteer",
    status: "active",
    classes: ["Plastyka", "Muzyka"],
    initials: "MK",
  },
];

export const mockStudents: MockStudent[] = [
  {
    id: "s1",
    firstName: "Jan",
    lastName: "Kowalski",
    initials: "JK",
    volunteer: "Marek Nowak",
    classes: ["Matematyka", "Robotyka"],
    attendance: 92,
  },
  {
    id: "s2",
    firstName: "Zofia",
    lastName: "Nowak",
    initials: "ZN",
    volunteer: "Piotr Zieliński",
    classes: ["Język angielski", "Plastyka"],
    attendance: 88,
  },
  {
    id: "s3",
    firstName: "Jakub",
    lastName: "Wiśniewski",
    initials: "JW",
    volunteer: "Magdalena Kamińska",
    classes: ["Plastyka", "Muzyka"],
    attendance: 95,
  },
  {
    id: "s4",
    firstName: "Maja",
    lastName: "Woźniak",
    initials: "MW",
    volunteer: null,
    classes: ["Matematyka"],
    attendance: 78,
  },
  {
    id: "s5",
    firstName: "Aleksander",
    lastName: "Kamiński",
    initials: "AK",
    volunteer: "Marek Nowak",
    classes: ["Matematyka", "Język polski"],
    attendance: 85,
  },
  {
    id: "s6",
    firstName: "Lena",
    lastName: "Lewandowska",
    initials: "LL",
    volunteer: "Piotr Zieliński",
    classes: ["Język angielski"],
    attendance: 91,
  },
];

export const mockClasses: MockClass[] = [
  {
    id: "c1",
    name: "Matematyka",
    instructor: "Marek Nowak",
    room: "Sala 101",
    dayOfWeek: "Poniedziałek",
    startTime: "16:00",
    endTime: "17:30",
    studentsCount: 8,
    maxStudents: 12,
    status: "active",
  },
  {
    id: "c2",
    name: "Język angielski",
    instructor: "Piotr Zieliński",
    room: "Sala 203",
    dayOfWeek: "Wtorek",
    startTime: "15:00",
    endTime: "16:00",
    studentsCount: 6,
    maxStudents: 10,
    status: "active",
  },
  {
    id: "c3",
    name: "Plastyka",
    instructor: "Magdalena Kamińska",
    room: "Pracownia",
    dayOfWeek: "Środa",
    startTime: "16:00",
    endTime: "17:30",
    studentsCount: 10,
    maxStudents: 10,
    status: "active",
  },
  {
    id: "c4",
    name: "Robotyka",
    instructor: "Marek Nowak",
    room: "Sala 102",
    dayOfWeek: "Czwartek",
    startTime: "15:30",
    endTime: "17:00",
    studentsCount: 5,
    maxStudents: 8,
    status: "planned",
  },
  {
    id: "c5",
    name: "Muzyka",
    instructor: "Magdalena Kamińska",
    room: "Sala muzyczna",
    dayOfWeek: "Piątek",
    startTime: "16:00",
    endTime: "17:00",
    studentsCount: 4,
    maxStudents: 8,
    status: "active",
  },
];

export const mockAnnouncements: MockAnnouncement[] = [
  {
    id: "a1",
    title: "Zapisy na nowy semestr",
    content:
      "Rozpoczynamy zapisy na zajęcia w nowym semestrze. Prosimy o kontakt z biurem w celu potwierdzenia udziału.",
    author: "Anna Kowalska",
    date: "2026-03-06",
    status: "active",
    priority: "high",
    recipients: "Wszyscy",
  },
  {
    id: "a2",
    title: "Zmiana godzin otwarcia",
    content:
      "Od przyszłego tygodnia biuro będzie czynne od 9:00 do 17:00. Przepraszamy za utrudnienia.",
    author: "Marek Nowak",
    date: "2026-03-04",
    status: "active",
    priority: "normal",
    recipients: "Rodzice",
  },
  {
    id: "a3",
    title: "Spotkanie wolontariuszy",
    content:
      "Zapraszamy na comiesięczne spotkanie wolontariuszy w piątek o godzinie 18:00 w sali konferencyjnej.",
    author: "Piotr Zieliński",
    date: "2026-03-02",
    status: "draft",
    priority: "normal",
    recipients: "Wolontariusze",
  },
  {
    id: "a4",
    title: "Odwołane zajęcia z plastyki",
    content:
      "Zajęcia z plastyki w dniu 10.03 zostają odwołane z powodu choroby prowadzącej. Przepraszamy.",
    author: "Magdalena Kamińska",
    date: "2026-03-07",
    status: "active",
    priority: "high",
    recipients: "Rodzice",
  },
];

export const mockForumPosts: MockForumPost[] = [
  {
    id: "f1",
    title: "Pomysl na wyciecke edukacyjna",
    author: "Anna Kowalska",
    authorRole: "parent",
    date: "2026-03-06",
    replies: 5,
    lastReply: "2026-03-07",
    category: "Pomysly",
  },
  {
    id: "f2",
    title: "Materialy do nauki matematyki",
    author: "Marek Nowak",
    authorRole: "volunteer",
    date: "2026-03-04",
    replies: 3,
    lastReply: "2026-03-05",
    category: "Materialy",
  },
  {
    id: "f3",
    title: "Organizacja dnia otwartego",
    author: "Piotr Zieliński",
    authorRole: "volunteer",
    date: "2026-03-01",
    replies: 8,
    lastReply: "2026-03-06",
    category: "Wydarzenia",
  },
  {
    id: "f4",
    title: "Jak pomoc dziecku w nauce?",
    author: "Katarzyna Woźniak",
    authorRole: "parent",
    date: "2026-02-28",
    replies: 12,
    lastReply: "2026-03-07",
    category: "Porady",
  },
];

export const mockScheduleEvents: MockScheduleEvent[] = [
  {
    id: "e1",
    className: "Matematyka",
    instructor: "Marek Nowak",
    room: "Sala 101",
    startTime: "16:00",
    endTime: "17:30",
    dayOfWeek: 0,
    status: "confirmed",
  },
  {
    id: "e2",
    className: "Język angielski",
    instructor: "Piotr Zieliński",
    room: "Sala 203",
    startTime: "15:00",
    endTime: "16:00",
    dayOfWeek: 1,
    status: "confirmed",
  },
  {
    id: "e3",
    className: "Plastyka",
    instructor: "Magdalena Kamińska",
    room: "Pracownia",
    startTime: "16:00",
    endTime: "17:30",
    dayOfWeek: 2,
    status: "confirmed",
  },
  {
    id: "e4",
    className: "Robotyka",
    instructor: "Marek Nowak",
    room: "Sala 102",
    startTime: "15:30",
    endTime: "17:00",
    dayOfWeek: 3,
    status: "pending",
  },
  {
    id: "e5",
    className: "Muzyka",
    instructor: "Magdalena Kamińska",
    room: "Sala muzyczna",
    startTime: "16:00",
    endTime: "17:00",
    dayOfWeek: 4,
    status: "confirmed",
  },
  {
    id: "e6",
    className: "Język polski",
    instructor: "Piotr Zieliński",
    room: "Sala 203",
    startTime: "14:00",
    endTime: "15:30",
    dayOfWeek: 0,
    status: "cancelled",
  },
];

export const todayClasses = [
  {
    time: "14:00 - 15:30",
    name: "Język polski",
    instructor: "Piotr Zieliński",
    room: "Sala 203",
    status: "cancelled" as const,
  },
  {
    time: "16:00 - 17:30",
    name: "Matematyka",
    instructor: "Marek Nowak",
    room: "Sala 101",
    status: "confirmed" as const,
  },
  {
    time: "16:00 - 17:30",
    name: "Plastyka",
    instructor: "Magdalena Kamińska",
    room: "Pracownia",
    status: "confirmed" as const,
  },
  {
    time: "15:30 - 17:00",
    name: "Robotyka",
    instructor: "Marek Nowak",
    room: "Sala 102",
    status: "pending" as const,
  },
];
