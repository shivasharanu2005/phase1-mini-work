import { useState, useMemo, useEffect } from "react";
import { useLocation } from "wouter";
import { useStudents } from "@/context/StudentContext";
import { Student, DEPARTMENTS } from "@/lib/data";
import {
  Users,
  UserCheck,
  UserX,
  TrendingUp,
  Plus,
  Pencil,
  Trash2,
  Search,
  X,
  ChevronDown,
  GraduationCap,
  Filter,
} from "lucide-react";

type SortField = "name" | "rollNo" | "department" | "year" | "cgpa";
type SortDir = "asc" | "desc";

const avatarColors = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-violet-500",
  "bg-orange-500",
  "bg-pink-500",
  "bg-cyan-500",
  "bg-amber-500",
  "bg-rose-500",
];

function getAvatarColor(id: number) {
  return avatarColors[id % avatarColors.length];
}

type ModalType = "add" | "edit" | "delete" | null;

const emptyForm = {
  name: "",
  email: "",
  rollNo: "",
  department: "",
  year: 1,
  cgpa: 0,
  status: "active" as "active" | "inactive",
  phone: "",
  address: "",
  joinDate: new Date().toISOString().split("T")[0],
};

export default function Dashboard() {
  const { students, addStudent, deleteStudent, updateStudent, isLoggedIn } = useStudents();
  const [, navigate] = useLocation();

  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [modal, setModal] = useState<ModalType>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn) {
    return null;
  }

  const filtered = useMemo(() => {
    return students
      .filter((s) => {
        const q = search.toLowerCase();
        const matchSearch =
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.rollNo.toLowerCase().includes(q) ||
          s.email.toLowerCase().includes(q) ||
          s.department.toLowerCase().includes(q);
        const matchDept = !deptFilter || s.department === deptFilter;
        const matchYear = !yearFilter || s.year === Number(yearFilter);
        const matchStatus = !statusFilter || s.status === statusFilter;
        return matchSearch && matchDept && matchYear && matchStatus;
      })
      .sort((a, b) => {
        let aVal: string | number = a[sortField];
        let bVal: string | number = b[sortField];
        if (typeof aVal === "string") aVal = aVal.toLowerCase();
        if (typeof bVal === "string") bVal = bVal.toLowerCase();
        return sortDir === "asc"
          ? aVal < bVal ? -1 : aVal > bVal ? 1 : 0
          : aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
      });
  }, [students, search, deptFilter, yearFilter, statusFilter, sortField, sortDir]);

  const stats = useMemo(() => ({
    total: students.length,
    active: students.filter((s) => s.status === "active").length,
    inactive: students.filter((s) => s.status === "inactive").length,
    avgCgpa: students.length ? (students.reduce((a, s) => a + s.cgpa, 0) / students.length).toFixed(2) : "0.00",
  }), [students]);

  const openAdd = () => {
    setForm(emptyForm);
    setFormError("");
    setModal("add");
  };

  const openEdit = (s: Student) => {
    setSelectedId(s.id);
    setForm({
      name: s.name,
      email: s.email,
      rollNo: s.rollNo,
      department: s.department,
      year: s.year,
      cgpa: s.cgpa,
      status: s.status,
      phone: s.phone,
      address: s.address,
      joinDate: s.joinDate,
    });
    setFormError("");
    setModal("edit");
  };

  const openDelete = (id: number) => {
    setSelectedId(id);
    setModal("delete");
  };

  const closeModal = () => {
    setModal(null);
    setSelectedId(null);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "year" || name === "cgpa" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.rollNo || !form.department) {
      setFormError("Please fill all required fields.");
      return;
    }
    if (form.cgpa < 0 || form.cgpa > 10) {
      setFormError("CGPA must be between 0 and 10.");
      return;
    }
    if (modal === "add") {
      await addStudent(form);
    } else if (modal === "edit" && selectedId !== null) {
      await updateStudent(selectedId, form);
    }
    closeModal();
  };

  const handleDelete = async () => {
    if (selectedId !== null) {
      await deleteStudent(selectedId);
    }
    closeModal();
  };

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const deptCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    students.forEach((s) => {
      counts[s.department] = (counts[s.department] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4);
  }, [students]);

  return (
    <div className="flex-1 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground text-sm mt-1">Manage all student records</p>
          </div>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-medium text-sm hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            Add Student
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Students", value: stats.total, icon: Users, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950/30" },
            { label: "Active Students", value: stats.active, icon: UserCheck, color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
            { label: "Inactive Students", value: stats.inactive, icon: UserX, color: "text-red-500", bg: "bg-red-50 dark:bg-red-950/30" },
            { label: "Average CGPA", value: stats.avgCgpa, icon: TrendingUp, color: "text-violet-500", bg: "bg-violet-50 dark:bg-violet-950/30" },
          ].map((stat) => (
            <div key={stat.label} className="bg-card border border-card-border rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </div>
              <div className="text-2xl font-bold mb-0.5">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {deptCounts.length > 0 && (
          <div className="bg-card border border-card-border rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-primary" />
              <h2 className="font-semibold">Department Distribution</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {deptCounts.map(([dept, count]) => (
                <div key={dept} className="text-center">
                  <div className="text-2xl font-bold text-primary">{count}</div>
                  <div className="text-xs text-muted-foreground mt-1">{dept}</div>
                  <div className="w-full bg-muted rounded-full h-1.5 mt-2">
                    <div
                      className="bg-primary h-1.5 rounded-full"
                      style={{ width: `${(count / stats.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-card border border-card-border rounded-2xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name, roll no, email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex gap-2 flex-wrap">
              <div className="relative">
                <select
                  value={deptFilter}
                  onChange={(e) => setDeptFilter(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">All Departments</option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">All Years</option>
                  {[1, 2, 3, 4].map((y) => <option key={y} value={y}>Year {y}</option>)}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>

              {(deptFilter || yearFilter || statusFilter || search) && (
                <button
                  onClick={() => { setSearch(""); setDeptFilter(""); setYearFilter(""); setStatusFilter(""); }}
                  className="flex items-center gap-1 px-3 py-2.5 rounded-xl border border-destructive/30 text-destructive text-sm hover:bg-destructive/10 transition-colors"
                >
                  <Filter className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="text-sm text-muted-foreground">
            Showing {filtered.length} of {students.length} students
          </div>

          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full min-w-[700px] text-sm">
              <thead>
                <tr className="border-b border-border">
                  {[
                    { field: "name" as SortField, label: "Student" },
                    { field: "rollNo" as SortField, label: "Roll No" },
                    { field: "department" as SortField, label: "Department" },
                    { field: "year" as SortField, label: "Year" },
                    { field: "cgpa" as SortField, label: "CGPA" },
                  ].map((col) => (
                    <th
                      key={col.field}
                      className="text-left py-3 px-2 font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors select-none"
                      onClick={() => toggleSort(col.field)}
                    >
                      <div className="flex items-center gap-1">
                        {col.label}
                        <ChevronDown
                          className={`w-3 h-3 transition-transform ${sortField === col.field && sortDir === "desc" ? "rotate-180" : ""} ${sortField !== col.field ? "opacity-30" : ""}`}
                        />
                      </div>
                    </th>
                  ))}
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Status</th>
                  <th className="text-right py-3 px-2 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-muted-foreground">
                      No students found. Try adjusting your search or filters.
                    </td>
                  </tr>
                ) : (
                  filtered.map((s) => (
                    <tr key={s.id} className="hover:bg-muted/40 transition-colors">
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-full ${getAvatarColor(s.id)} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                            {s.avatar}
                          </div>
                          <div>
                            <div className="font-medium">{s.name}</div>
                            <div className="text-xs text-muted-foreground">{s.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-2 font-mono text-xs text-muted-foreground">{s.rollNo}</td>
                      <td className="py-3 px-2 text-sm">{s.department}</td>
                      <td className="py-3 px-2 text-sm">Year {s.year}</td>
                      <td className="py-3 px-2">
                        <span className={`font-semibold ${s.cgpa >= 8 ? "text-emerald-600" : s.cgpa >= 6 ? "text-amber-600" : "text-red-500"}`}>
                          {s.cgpa.toFixed(1)}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${s.status === "active" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"}`}>
                          {s.status === "active" ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-1 justify-end">
                          <button
                            onClick={() => openEdit(s)}
                            className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                            title="Edit student"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => openDelete(s.id)}
                            className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                            title="Delete student"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {(modal === "add" || modal === "edit") && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-card border border-card-border rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-lg font-semibold">{modal === "add" ? "Add New Student" : "Edit Student"}</h2>
              <button onClick={closeModal} className="p-2 rounded-lg hover:bg-muted transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {formError && (
                <div className="text-sm text-destructive bg-destructive/10 px-4 py-3 rounded-xl">{formError}</div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1.5">Full Name *</label>
                  <input name="name" value={form.name} onChange={handleFormChange} required placeholder="Student name"
                    className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Email *</label>
                  <input name="email" type="email" value={form.email} onChange={handleFormChange} required placeholder="Email"
                    className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Roll Number *</label>
                  <input name="rollNo" value={form.rollNo} onChange={handleFormChange} required placeholder="e.g. CS2021001"
                    className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Department *</label>
                  <select name="department" value={form.department} onChange={handleFormChange} required
                    className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option value="">Select department</option>
                    {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Year *</label>
                  <select name="year" value={form.year} onChange={handleFormChange}
                    className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    {[1, 2, 3, 4].map((y) => <option key={y} value={y}>Year {y}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">CGPA (0-10) *</label>
                  <input name="cgpa" type="number" min="0" max="10" step="0.01" value={form.cgpa} onChange={handleFormChange}
                    className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Phone</label>
                  <input name="phone" value={form.phone} onChange={handleFormChange} placeholder="+91-XXXXXXXXXX"
                    className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Status</label>
                  <select name="status" value={form.status} onChange={handleFormChange}
                    className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Join Date</label>
                  <input name="joinDate" type="date" value={form.joinDate} onChange={handleFormChange}
                    className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1.5">Address</label>
                  <textarea name="address" value={form.address} onChange={handleFormChange} rows={2} placeholder="Student address"
                    className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={closeModal}
                  className="flex-1 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors">
                  Cancel
                </button>
                <button type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                  {modal === "add" ? "Add Student" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === "delete" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-card border border-card-border rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <div className="flex items-center justify-center w-14 h-14 bg-destructive/10 rounded-full mx-auto mb-4">
              <Trash2 className="w-7 h-7 text-destructive" />
            </div>
            <h2 className="text-lg font-semibold text-center mb-2">Delete Student</h2>
            <p className="text-muted-foreground text-sm text-center mb-6">
              Are you sure you want to delete this student? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={closeModal}
                className="flex-1 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors">
                Cancel
              </button>
              <button onClick={handleDelete}
                className="flex-1 py-2.5 rounded-xl bg-destructive text-destructive-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
