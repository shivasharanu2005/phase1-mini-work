import { availableMemory } from "node:process";

export type Student = {
  id: number;
  name: string;
  email: string;
  rollNo: string;
  department: string;
  year: number;
  cgpa: number;
  status: "active" | "inactive";
  phone: string;
  address: string;
  joinDate: string;
  avatar: string;
};

export const DEPARTMENTS = [
  "Computer Science",
  "Electronics",
  "Mechanical",
  "Civil",
  "Electrical",
  "Information Technology",
  "Chemical",
  "Biotechnology",
  "aiml",
];

export const initialStudents: Student[] = [
  {
    id: 1,
    name: "shivasharanu",
    email: "aanya.sharma@university.edu",
    rollNo: "1ce24ai077",
    department: "Computer Science",
    year: 2,
    cgpa: 9.2,
    status: "active",
    phone: "+91-9876543210",
    address: "Block A, Hostel 1, University Campus",
    joinDate: "2021-07-15",
    avatar: "AS",
  },
  {
    id: 2,
    name: "Rahul Verma",
    email: "rahul.verma@university.edu",
    rollNo: "EC2021042",
    department: "Electronics",
    year: 4,
    cgpa: 8.7,
    status: "active",
    phone: "+91-9812345678",
    address: "Block B, Hostel 2, University Campus",
    joinDate: "2021-07-15",
    avatar: "RV",
  },
  {
    id: 3,
    name: "Priya Singh",
    email: "priya.singh@university.edu",
    rollNo: "ME2022010",
    department: "Mechanical",
    year: 3,
    cgpa: 7.8,
    status: "active",
    phone: "+91-9987654321",
    address: "Block C, Hostel 1, University Campus",
    joinDate: "2022-07-20",
    avatar: "PS",
  },
  {
    id: 4,
    name: "Karan Mehta",
    email: "karan.mehta@university.edu",
    rollNo: "IT2021025",
    department: "Information Technology",
    year: 4,
    cgpa: 8.4,
    status: "active",
    phone: "+91-9765432109",
    address: "Off-campus, Sector 15",
    joinDate: "2021-07-15",
    avatar: "KM",
  },
  {
    id: 5,
    name: "Divya Patel",
    email: "divya.patel@university.edu",
    rollNo: "CE2023005",
    department: "Civil",
    year: 2,
    cgpa: 9.5,
    status: "active",
    phone: "+91-9654321098",
    address: "Block D, Hostel 3, University Campus",
    joinDate: "2023-07-18",
    avatar: "DP",
  },
  {
    id: 6,
    name: "Arjun Nair",
    email: "arjun.nair@university.edu",
    rollNo: "EE2022033",
    department: "Electrical",
    year: 3,
    cgpa: 6.9,
    status: "inactive",
    phone: "+91-9543210987",
    address: "Block A, Hostel 2, University Campus",
    joinDate: "2022-07-20",
    avatar: "AN",
  },
  {
    id: 7,
    name: "Sneha Gupta",
    email: "sneha.gupta@university.edu",
    rollNo: "CS2022018",
    department: "Computer Science",
    year: 3,
    cgpa: 9.0,
    status: "active",
    phone: "+91-9432109876",
    address: "Block B, Hostel 4, University Campus",
    joinDate: "2022-07-20",
    avatar: "SG",
  },
  {
    id: 8,
    name: "Rohit Kumar",
    email: "rohit.kumar@university.edu",
    rollNo: "BT2023011",
    department: "Biotechnology",
    year: 2,
    cgpa: 8.1,
    status: "active",
    phone: "+91-9321098765",
    address: "Off-campus, Green Park",
    joinDate: "2023-07-18",
    avatar: "RK",
  },
];

export type ContactMessage = {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
};
