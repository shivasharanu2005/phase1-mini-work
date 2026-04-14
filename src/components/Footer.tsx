import { GraduationCap, Mail, Phone, MapPin, Globe } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg">Student MS</span>
            </div>
            <p className="text-sidebar-foreground/70 text-sm leading-relaxed">
              A comprehensive Student Management System built as a Second year
              engineering project. Manage students, track performance, and
              streamline administrative tasks.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sidebar-foreground">Quick Links</h3>
            <ul className="space-y-2 text-sm text-sidebar-foreground/70">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Project" },
                { href: "/login", label: "Admin Login" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sidebar-foreground">Contact Info</h3>
            <ul className="space-y-3 text-sm text-sidebar-foreground/70">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>Department of AIML, City Engineering Campus</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>shivasharanubk@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+91-8660634827</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary shrink-0" />
                <a href="https://github.com/shivasharanu2005" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  github.com/shivasharanu2005
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sidebar-border mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-sidebar-foreground/50">
          <p>© 2026 Student Management System. Second Year Engineering Project.</p>
          <p>Built with React, TypeScript, Tailwind CSS & Node.js</p>
        </div>
      </div>
    </footer>
  );
}
