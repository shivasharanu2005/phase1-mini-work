# 🎓 Student Management System

A comprehensive web-based platform for managing student records, tracking academic performance, and streamlining university administration. Built as a **second Year Engineering student Project 2026**.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)

---

## ✨ Features

- **Student CRUD Operations** — Add, edit, delete, and view student records
- **Dashboard Analytics** — Visual statistics with charts for department-wise and performance insights
- **Search & Filter** — Real-time search with department and year-wise filtering
- **Secure Admin Login** — Role-based authentication for admin access
- **Responsive Design** — Fully responsive UI for desktop, tablet, and mobile
- **Dark Theme** — Modern dark-themed UI with smooth animations

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | Frontend UI library |
| **TypeScript** | Type-safe development |
| **Vite** | Build tool & dev server |
| **Tailwind CSS 4** | Utility-first styling |
| **Wouter** | Client-side routing |
| **Radix UI** | Accessible UI primitives |
| **Lucide React** | Icon library |
| **Recharts** | Dashboard charts |
| **Framer Motion** | Animations |

## 📁 Project Structure

```
student-management/
├── public/                  # Static assets
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components (Button, Card, Dialog, etc.)
│   │   ├── Navbar.tsx       # Navigation bar
│   │   └── Footer.tsx       # Footer
│   ├── context/
│   │   └── StudentContext.tsx  # Global state management for students & auth
│   ├── hooks/
│   │   ├── use-mobile.tsx   # Mobile detection hook
│   │   └── use-toast.ts     # Toast notification hook
│   ├── lib/
│   │   ├── data.ts          # Student data types & initial data
│   │   └── utils.ts         # Utility functions (cn)
│   ├── pages/
│   │   ├── Home.tsx         # Landing page
│   │   ├── About.tsx        # Project information
│   │   ├── Login.tsx        # Admin login page
│   │   ├── Dashboard.tsx    # Student management dashboard
│   │   ├── Contact.tsx      # Contact form
│   │   └── NotFound.tsx     # 404 page
│   ├── App.tsx              # Root component with routing
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles & theme variables
├── .env                     # Environment variables
├── index.html               # HTML entry point
├── package.json             # Dependencies & scripts
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite configuration
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/student-management.git

# Navigate to the project directory
cd student-management

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:5000/**

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run serve` | Preview production build |
| `npm run typecheck` | Run TypeScript type checking |

## 🔐 Login Credentials

| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `admin123` |

## 📄 Pages Overview

| Page | Route | Description |
|---|---|---|
| Home | `/` | Landing page with features, stats, and CTA |
| About | `/about` | Project details and documentation |
| Login | `/login` | Admin authentication |
| Dashboard | `/dashboard` | Student management (requires login) |
| Contact | `/contact` | Contact form |

## 👥 Student Data Fields

Each student record contains:

- **Name**, **Email**, **Phone**, **Address**
- **Roll Number**, **Department**, **Year**
- **CGPA**, **Status** (Active/Inactive)
- **Join Date**, **Avatar** (auto-generated initials)

### Supported Departments

Computer Science · Electronics · Mechanical · Civil · Electrical · Information Technology · Chemical · Biotechnology

### Supported years

1st · 2nd · 3rd · 4th

---

## 📝 License

This project is developed as a second year Engineering student Project for academic purposes.
