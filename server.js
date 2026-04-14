import express from "express";
import initSqlJs from "sql.js";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, "students.db");

// Middleware
app.use(cors());
app.use(express.json());

let db;

// Helper to save DB to file
function saveDb() {
  const data = db.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(DB_PATH, buffer);
}

// Helper to run a query and return all results
function queryAll(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const results = [];
  while (stmt.step()) {
    results.push(stmt.getAsObject());
  }
  stmt.free();
  return results;
}

// Helper to run a query and return first result
function queryOne(sql, params = []) {
  const results = queryAll(sql, params);
  return results.length > 0 ? results[0] : null;
}

// Helper to run a statement (INSERT/UPDATE/DELETE)
function run(sql, params = []) {
  db.run(sql, params);
  saveDb();
}

async function startServer() {
  const SQL = await initSqlJs();

  // Load existing DB or create new one
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
    console.log("📂 Loaded existing database");
  } else {
    db = new SQL.Database();
    console.log("🆕 Created new database");
  }

  // Create tables
  db.run(`
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      rollNo TEXT NOT NULL UNIQUE,
      department TEXT NOT NULL,
      year INTEGER NOT NULL,
      cgpa REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'active',
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      joinDate TEXT NOT NULL,
      avatar TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin'
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      date TEXT NOT NULL
    )
  `);

  // Seed default admin user if not exists
  const adminExists = queryOne("SELECT id FROM users WHERE username = ?", ["admin"]);
  if (!adminExists) {
    run("INSERT INTO users (username, password, role) VALUES (?, ?, ?)", ["admin", "admin123", "admin"]);
    console.log("✅ Default admin user created (admin / admin123)");
  }

  // Seed initial students if table is empty
  const countResult = queryOne("SELECT COUNT(*) as count FROM students");
  if (countResult.count === 0) {
    const initialStudents = [
      ["Aanya Sharma", "aanya.sharma@university.edu", "CS2021001", "Computer Science", 4, 9.2, "active", "+91-9876543210", "Block A, Hostel 1, University Campus", "2021-07-15", "AS"],
      ["Rahul Verma", "rahul.verma@university.edu", "EC2021042", "Electronics", 4, 8.7, "active", "+91-9812345678", "Block B, Hostel 2, University Campus", "2021-07-15", "RV"],
      ["Priya Singh", "priya.singh@university.edu", "ME2022010", "Mechanical", 3, 7.8, "active", "+91-9987654321", "Block C, Hostel 1, University Campus", "2022-07-20", "PS"],
      ["Karan Mehta", "karan.mehta@university.edu", "IT2021025", "Information Technology", 4, 8.4, "active", "+91-9765432109", "Off-campus, Sector 15", "2021-07-15", "KM"],
      ["Divya Patel", "divya.patel@university.edu", "CE2023005", "Civil", 2, 9.5, "active", "+91-9654321098", "Block D, Hostel 3, University Campus", "2023-07-18", "DP"],
      ["Arjun Nair", "arjun.nair@university.edu", "EE2022033", "Electrical", 3, 6.9, "inactive", "+91-9543210987", "Block A, Hostel 2, University Campus", "2022-07-20", "AN"],
      ["Sneha Gupta", "sneha.gupta@university.edu", "CS2022018", "Computer Science", 3, 9.0, "active", "+91-9432109876", "Block B, Hostel 4, University Campus", "2022-07-20", "SG"],
      ["Rohit Kumar", "rohit.kumar@university.edu", "BT2023011", "Biotechnology", 2, 8.1, "active", "+91-9321098765", "Off-campus, Green Park", "2023-07-18", "RK"],
      ["RamKumar", "ram.kumar@university.edu", "ce24ai978", "aiml", 2, 8.1, "active", "+91-9321098765", "Off-campus, Green Park", "2023-07-18", "RK"],
    ];

    for (const s of initialStudents) {
      db.run(
        `INSERT INTO students (name, email, rollNo, department, year, cgpa, status, phone, address, joinDate, avatar)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        s
      );
    }
    saveDb();
    console.log("✅ Seeded 9 initial students");
  }

  // ==================== API ROUTES ====================

  // --- Auth ---
  app.post("/api/auth/login", (req, res) => {
    const { username, password } = req.body;
    const user = queryOne("SELECT * FROM users WHERE username = ? AND password = ?", [username, password]);
    if (user) {
      res.json({ success: true, user: { id: user.id, username: user.username, role: user.role } });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  });

  // --- Students ---
  app.get("/api/students", (req, res) => {
    const students = queryAll("SELECT * FROM students ORDER BY id ASC");
    res.json(students);
  });

  app.get("/api/students/:id", (req, res) => {
    const student = queryOne("SELECT * FROM students WHERE id = ?", [Number(req.params.id)]);
    if (student) {
      res.json(student);
    } else {
      res.status(404).json({ error: "Student not found" });
    }
  });

  app.post("/api/students", (req, res) => {
    const { name, email, rollNo, department, year, cgpa, status, phone, address, joinDate } = req.body;
    const avatar = name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
    try {
      db.run(
        `INSERT INTO students (name, email, rollNo, department, year, cgpa, status, phone, address, joinDate, avatar)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [name, email, rollNo, department, year, cgpa, status || "active", phone, address, joinDate, avatar]
      );
      saveDb();
      const student = queryOne("SELECT * FROM students WHERE rollNo = ?", [rollNo]);
      res.status(201).json(student);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put("/api/students/:id", (req, res) => {
    const { name, email, rollNo, department, year, cgpa, status, phone, address, joinDate } = req.body;
    const avatar = name ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : undefined;
    try {
      db.run(
        `UPDATE students SET 
          name = COALESCE(?, name),
          email = COALESCE(?, email),
          rollNo = COALESCE(?, rollNo),
          department = COALESCE(?, department),
          year = COALESCE(?, year),
          cgpa = COALESCE(?, cgpa),
          status = COALESCE(?, status),
          phone = COALESCE(?, phone),
          address = COALESCE(?, address),
          joinDate = COALESCE(?, joinDate),
          avatar = COALESCE(?, avatar)
        WHERE id = ?`,
        [name, email, rollNo, department, year, cgpa, status, phone, address, joinDate, avatar, Number(req.params.id)]
      );
      saveDb();
      const student = queryOne("SELECT * FROM students WHERE id = ?", [Number(req.params.id)]);
      if (student) {
        res.json(student);
      } else {
        res.status(404).json({ error: "Student not found" });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete("/api/students/:id", (req, res) => {
    const before = queryOne("SELECT id FROM students WHERE id = ?", [Number(req.params.id)]);
    if (before) {
      run("DELETE FROM students WHERE id = ?", [Number(req.params.id)]);
      res.json({ success: true });
    } else {
      res.status(404).json({ error: "Student not found" });
    }
  });

  // --- Contact Messages ---
  app.post("/api/contacts", (req, res) => {
    const { name, email, subject, message } = req.body;
    const date = new Date().toISOString().split("T")[0];
    try {
      db.run(
        `INSERT INTO contacts (name, email, subject, message, date) VALUES (?, ?, ?, ?, ?)`,
        [name, email, subject, message, date]
      );
      saveDb();
      const maxIdResult = db.exec("SELECT MAX(id) FROM contacts");
      const lastId = maxIdResult[0] && maxIdResult[0].values && maxIdResult[0].values[0] ? maxIdResult[0].values[0][0] : 1;
      res.status(201).json({ id: lastId, name, email, subject, message, date });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get("/api/contacts", (req, res) => {
    const contacts = queryAll("SELECT * FROM contacts ORDER BY id DESC");
    res.json(contacts);
  });

  // Serve static files in production or redirect to frontend in dev
  if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "dist/public")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist/public", "index.html"));
    });
  } else {
    app.get("/", (req, res) => {
      res.redirect("http://localhost:5000/");
    });
  }

  // Start server
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📦 Database: ${DB_PATH}`);
  });
}

startServer().catch(console.error);
