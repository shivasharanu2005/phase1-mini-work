import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Student } from "@/lib/data";
import { supabase } from "@/lib/supabase";

type StudentContextType = {
  students: Student[];
  addStudent: (student: Omit<Student, "id" | "avatar">) => Promise<void>;
  deleteStudent: (id: number) => Promise<void>;
  updateStudent: (id: number, student: Partial<Student>) => Promise<void>;
  getStudent: (id: number) => Student | undefined;
  isLoggedIn: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  currentUser: string;
  loading: boolean;
};

const StudentContext = createContext<StudentContextType | null>(null);

export function StudentProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState("");
  const [loading, setLoading] = useState(true);

  // Load students from Supabase on mount
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const { data, error } = await supabase
        .from("students")
        .select("*")
        .order("id", { ascending: true });

      if (error) throw error;
      setStudents(data || []);
    } catch (err) {
      console.error("Failed to fetch students:", err);
    } finally {
      setLoading(false);
    }
  };

  const addStudent = async (studentData: Omit<Student, "id" | "avatar">) => {
    try {
      const avatar = studentData.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

      const { data, error } = await supabase
        .from("students")
        .insert([{ ...studentData, avatar }])
        .select()
        .single();

      if (error) throw error;
      if (data) {
        setStudents((prev) => [...prev, data]);
      }
    } catch (err) {
      console.error("Failed to add student:", err);
    }
  };

  const deleteStudent = async (id: number) => {
    try {
      const { error } = await supabase
        .from("students")
        .delete()
        .eq("id", id);

      if (error) throw error;
      setStudents((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      console.error("Failed to delete student:", err);
    }
  };

  const updateStudent = async (id: number, studentData: Partial<Student>) => {
    try {
      // Recompute avatar if name changed
      const updatePayload: Partial<Student> = { ...studentData };
      if (studentData.name) {
        updatePayload.avatar = studentData.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2);
      }

      const { data, error } = await supabase
        .from("students")
        .update(updatePayload)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      if (data) {
        setStudents((prev) => prev.map((s) => (s.id === id ? data : s)));
      }
    } catch (err) {
      console.error("Failed to update student:", err);
    }
  };

  const getStudent = (id: number) => students.find((s) => s.id === id);

  const login = async (username: string, password: string) => {
    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("username", username)
        .eq("password", password)
        .single();

      if (error || !data) {
        return false;
      }

      setIsLoggedIn(true);
      setCurrentUser(data.username === "admin" ? "Administrator" : data.username);
      return true;
    } catch (err) {
      console.error("Login failed:", err);
      return false;
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCurrentUser("");
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        addStudent,
        deleteStudent,
        updateStudent,
        getStudent,
        isLoggedIn,
        login,
        logout,
        currentUser,
        loading,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error("useStudents must be used within StudentProvider");
  return ctx;
}
