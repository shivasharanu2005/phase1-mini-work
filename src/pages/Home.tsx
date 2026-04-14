import { Link } from "wouter";
import { useStudents } from "@/context/StudentContext";
import {
  GraduationCap,
  Users,
  BookOpen,
  BarChart3,
  Shield,
  ArrowRight,
  CheckCircle,
  Star,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Student Management",
    description:
      "Add, edit, and manage student records with complete profile information including department, year, and academic details.",
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-950/30",
  },
  {
    icon: BarChart3,
    title: "Performance Tracking",
    description:
      "Monitor CGPA and academic performance across all students with visual dashboards and statistics.",
    color: "text-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
  },
  {
    icon: BookOpen,
    title: "Department Wise Records",
    description:
      "Organize students by department, year, and status for easy access and administrative management.",
    color: "text-violet-500",
    bg: "bg-violet-50 dark:bg-violet-950/30",
  },
  {
    icon: Shield,
    title: "Secure Admin Access",
    description:
      "Role-based authentication ensures only authorized administrators can manage student data.",
    color: "text-orange-500",
    bg: "bg-orange-50 dark:bg-orange-950/30",
  },
];

const highlights = [
  "Full CRUD operations on student records",
  "Responsive design for all screen sizes",
  "Department and year-wise filtering",
  "Real-time search functionality",
  "Performance statistics & analytics",
  "Secure admin authentication",
];

const stats = [
  { label: "Students Enrolled", value: "500+" },
  { label: "Departments", value: "8" },
  { label: "Academic Years", value: "4" },
  { label: "Active Projects", value: "50+" },
];

export default function Home() {
  const { isLoggedIn, students } = useStudents();

  return (
    <div className="flex-1">
      <section className="relative bg-sidebar text-sidebar-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="w-4 h-4" />
              Second Year Engineering Project 2026
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Student{" "}
              <span className="text-primary">Management</span>{" "}
              System
            </h1>
            <p className="text-lg sm:text-xl text-sidebar-foreground/70 mb-8 max-w-2xl mx-auto leading-relaxed">
              A comprehensive web-based platform for managing student records,
              tracking academic performance, and streamlining university
              administration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isLoggedIn ? (
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                >
                  Go to Dashboard
                  <ArrowRight className="w-5 h-5" />
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </Link>
              )}
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border border-sidebar-border text-sidebar-foreground px-8 py-3 rounded-xl font-semibold hover:bg-sidebar-accent transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-primary/5 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Total Students", value: students.length },
              { label: "Active Students", value: students.filter((s) => s.status === "active").length },
              { label: "Departments", value: 8 },
              { label: "Avg CGPA", value: students.length ? (students.reduce((a, s) => a + s.cgpa, 0) / students.length).toFixed(1) : "0.0" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Key Features</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Everything you need to manage your student database effectively
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-card border border-card-border rounded-2xl p-6 hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <f.icon className={`w-6 h-6 ${f.color}`} />
                </div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Why Choose Our System?</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Built with modern technologies and best practices, our Student
                Management System offers a seamless experience for administrators
                and supports all key academic workflows.
              </p>
              <ul className="space-y-3">
                {highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm">{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                >
                  Read the full project documentation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-card border border-card-border rounded-2xl p-6 text-center"
                >
                  <div className="text-4xl font-bold text-primary mb-2">{s.value}</div>
                  <div className="text-sm text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sidebar text-sidebar-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <GraduationCap className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-sidebar-foreground/70 mb-8 max-w-md mx-auto">
            Login with your admin credentials to access the full dashboard and
            manage student records.
          </p>
          <Link
            href={isLoggedIn ? "/dashboard" : "/login"}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            {isLoggedIn ? "Open Dashboard" : "Admin Login"}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
