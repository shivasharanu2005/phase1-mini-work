import {
  GraduationCap,
  Code2,
  Database,
  Globe,
  Users,
  Target,
  Lightbulb,
  BookOpen,
} from "lucide-react";

const techStack = [
  { name: "React 18", desc: "UI library for building interactive interfaces", icon: "⚛️" },
  { name: "TypeScript", desc: "Strongly typed JavaScript for safer code", icon: "🔷" },
  { name: "Tailwind CSS", desc: "Utility-first CSS for responsive design", icon: "🎨" },
  { name: "Vite", desc: "Lightning-fast build tool and dev server", icon: "⚡" },
  { name: "Node.js / Express", desc: "Backend server with RESTful API endpoints", icon: "📋" },
  { name: "Lucide Icons", desc: "Clean and consistent icon library", icon: "✨" },
];

const modules = [
  {
    title: "Authentication Module",
    desc: "Secure login system with role-based access control for administrators.",
    icon: Globe,
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-950/30",
  },
  {
    title: "Student Records Module",
    desc: "Full CRUD operations for managing student profiles with department and year tracking.",
    icon: Users,
    color: "text-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
  },
  {
    title: "Dashboard & Analytics",
    desc: "Real-time statistics, department-wise distribution, and performance analytics.",
    icon: BookOpen,
    color: "text-violet-500",
    bg: "bg-violet-50 dark:bg-violet-950/30",
  },
  {
    title: "Search & Filter",
    desc: "Advanced search and multi-criteria filtering for quick student lookup.",
    icon: Database,
    color: "text-orange-500",
    bg: "bg-orange-50 dark:bg-orange-950/30",
  },
];

const team = [
  { name: "Project Guide", role: "Faculty Advisor", dept: "HOD, Artificial Intelligence and Machine Learning" },
  { name: "Developer", role: "Second Year Student", dept: "B.Tech AIML" },
  { name: "Project Type", role: "Second Year Project", dept: "Academic Year 2025-26" },
];

export default function About() {
  return (
    <div className="flex-1">
      <section className="bg-sidebar text-sidebar-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-2xl mb-6">
            <GraduationCap className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-4">About the Project</h1>
          <p className="text-sidebar-foreground/70 max-w-2xl mx-auto text-lg leading-relaxed">
            Student Management System — a Second year engineering project designed to
            modernize university record management through a web-based interface.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold">Project Objective</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The Student Management System aims to replace traditional paper-based and
                spreadsheet-based record keeping with a modern, secure, and efficient
                web application that simplifies the administration of student data.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                This system provides a centralized platform for university administrators
                to manage student enrollment, track academic performance, maintain
                department records, and generate useful insights through analytics.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Lightbulb className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold">Problem Statement</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Traditional student record systems are time-consuming, error-prone, and
                difficult to maintain. Data redundancy, lack of real-time access, and
                poor scalability are common challenges faced by educational institutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our solution provides a unified, responsive, and accessible web interface
                that enables efficient student management with real-time data access and
                intuitive search and filtering capabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">System Modules</h2>
            <p className="text-muted-foreground">Core functional modules of the application</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {modules.map((mod) => (
              <div key={mod.title} className="bg-card border border-card-border rounded-2xl p-6 flex gap-4">
                <div className={`w-12 h-12 ${mod.bg} rounded-xl flex items-center justify-center shrink-0`}>
                  <mod.icon className={`w-6 h-6 ${mod.color}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{mod.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{mod.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Code2 className="w-6 h-6 text-primary" />
              <h2 className="text-3xl font-bold">Technology Stack</h2>
            </div>
            <p className="text-muted-foreground">Modern technologies used in this project</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {techStack.map((tech) => (
              <div key={tech.name} className="bg-card border border-card-border rounded-xl p-5 flex gap-4 items-start">
                <span className="text-2xl">{tech.icon}</span>
                <div>
                  <div className="font-semibold mb-1">{tech.name}</div>
                  <div className="text-sm text-muted-foreground">{tech.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Project Details</h2>
            <p className="text-muted-foreground">Academic information and team</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((t) => (
              <div key={t.name} className="bg-card border border-card-border rounded-2xl p-6 text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-7 h-7 text-primary" />
                </div>
                <div className="font-semibold text-lg mb-1">{t.role}</div>
                <div className="text-muted-foreground text-sm">{t.dept}</div>
                <div className="mt-2 text-xs text-primary font-medium">{t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-sidebar text-sidebar-foreground">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Project Scope</h2>
          <div className="space-y-4">
            {[
              "Web-based application accessible from any modern browser",
              "Responsive design supporting desktop, tablet, and mobile devices",
              "Secure authentication with admin access control",
              "Full CRUD support for student records management",
              "Search, filter, and sort capabilities for efficient data retrieval",
              "Dashboard with real-time statistics and department analytics",
              "Contact form for queries and feedback submission",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-primary text-xs font-bold">{i + 1}</span>
                </div>
                <p className="text-sidebar-foreground/80 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
