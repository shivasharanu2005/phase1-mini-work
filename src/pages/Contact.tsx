import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, MessageSquare } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    lines: ["City Engineering College", "AIML Department", "Bangalore-560062"],
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-950/30",
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+91-8867180128", "+91-8660634827", "Mon-Fri, 9 AM – 5 PM"],
    color: "text-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["shivasharanubk@gmail.com", "subhashveerappa26@gmail.com", "cityengineering123@gmail.com"],
    color: "text-violet-500",
    bg: "bg-violet-50 dark:bg-violet-950/30",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error: submitError } = await supabase
        .from('contacts')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
            date: new Date().toISOString().split("T")[0]
          }
        ]);

      if (submitError) throw submitError;
      setSubmitted(true);
    } catch (err: any) {
      console.error("Submission failed:", err);
      setError(err.message || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="flex-1">
      <section className="bg-sidebar text-sidebar-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-2xl mb-6">
            <MessageSquare className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-sidebar-foreground/70 max-w-xl mx-auto">
            Have questions about the Student Management System? Get in touch with our team.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {contactInfo.map((info) => (
              <div key={info.title} className="bg-card border border-card-border rounded-2xl p-6">
                <div className={`w-12 h-12 ${info.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <info.icon className={`w-6 h-6 ${info.color}`} />
                </div>
                <h3 className="font-semibold text-lg mb-3">{info.title}</h3>
                <div className="space-y-1">
                  {info.lines.map((line, i) => (
                    <p key={i} className={`text-sm ${i === 0 ? "text-foreground" : "text-muted-foreground"}`}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="bg-card border border-card-border rounded-2xl p-12 text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 dark:bg-emerald-950/30 rounded-full mb-6">
                    <CheckCircle className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h2 className="text-2xl font-bold mb-3">Message Sent!</h2>
                  <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                    Thank you for reaching out. We'll get back to you within 24-48 business hours.
                  </p>
                  <button
                    onClick={handleReset}
                    className="px-6 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <div className="bg-card border border-card-border rounded-2xl p-8">
                  <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Subject *</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="technical">Technical Support</option>
                        <option value="project">Project Related</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Message *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Write your message here..."
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Send className="w-5 h-5" />
                      )}
                      {loading ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                </div>
              )}
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-card border border-card-border rounded-2xl p-6">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Office Hours
                </h3>
                <div className="space-y-3">
                  {[
                    { day: "Monday - Friday", time: "9:00 AM – 5:00 PM" },
                    { day: "Saturday", time: "10:00 AM – 2:00 PM" },
                    { day: "Sunday", time: "Closed" },
                  ].map((h) => (
                    <div key={h.day} className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">{h.day}</span>
                      <span className={`font-medium ${h.time === "Closed" ? "text-destructive" : "text-foreground"}`}>
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
                <h3 className="font-semibold text-lg mb-3">Quick Response</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  For urgent academic queries or technical issues, you can directly visit
                  the Department Office during office hours.
                </p>
                <div className="text-sm">
                  <p className="font-medium">Location:</p>
                  <p className="text-muted-foreground">Room 301, Engineering Block</p>
                </div>
              </div>

              <div className="bg-card border border-card-border rounded-2xl p-6">
                <h3 className="font-semibold mb-3">FAQ</h3>
                <div className="space-y-3">
                  {[
                    { q: "How to reset admin password?", a: "Contact department IT support." },
                    { q: "Can students access this system?", a: "Currently admin-only access." },
                    { q: "Is data backed up?", a: "Yes, daily automated backups." },
                  ].map((faq) => (
                    <div key={faq.q}>
                      <p className="text-sm font-medium text-foreground">{faq.q}</p>
                      <p className="text-xs text-muted-foreground">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
