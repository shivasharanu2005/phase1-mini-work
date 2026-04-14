-- =============================================
-- Supabase SQL Setup for Student Management System
-- Run this in your Supabase Dashboard > SQL Editor
-- =============================================

-- 1. Students Table
CREATE TABLE IF NOT EXISTS students (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  "rollNo" TEXT NOT NULL UNIQUE,
  department TEXT NOT NULL,
  year INTEGER NOT NULL,
  cgpa REAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  "joinDate" TEXT NOT NULL,
  avatar TEXT NOT NULL
);

-- 2. Users Table (for admin login)
CREATE TABLE IF NOT EXISTS users (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin'
);

-- 3. Contacts Table (for contact form)
CREATE TABLE IF NOT EXISTS contacts (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  date TEXT NOT NULL
);

-- 4. Insert default admin user
INSERT INTO users (username, password, role)
VALUES ('admin', 'admin123', 'admin')
ON CONFLICT (username) DO NOTHING;

-- 5. Seed initial students
INSERT INTO students (name, email, "rollNo", department, year, cgpa, status, phone, address, "joinDate", avatar) VALUES
  ('Aanya Sharma', 'aanya.sharma@university.edu', 'CS2021001', 'Computer Science', 4, 9.2, 'active', '+91-9876543210', 'Block A, Hostel 1, University Campus', '2021-07-15', 'AS'),
  ('Rahul Verma', 'rahul.verma@university.edu', 'EC2021042', 'Electronics', 4, 8.7, 'active', '+91-9812345678', 'Block B, Hostel 2, University Campus', '2021-07-15', 'RV'),
  ('Priya Singh', 'priya.singh@university.edu', 'ME2022010', 'Mechanical', 3, 7.8, 'active', '+91-9987654321', 'Block C, Hostel 1, University Campus', '2022-07-20', 'PS'),
  ('Karan Mehta', 'karan.mehta@university.edu', 'IT2021025', 'Information Technology', 4, 8.4, 'active', '+91-9765432109', 'Off-campus, Sector 15', '2021-07-15', 'KM'),
  ('Divya Patel', 'divya.patel@university.edu', 'CE2023005', 'Civil', 2, 9.5, 'active', '+91-9654321098', 'Block D, Hostel 3, University Campus', '2023-07-18', 'DP'),
  ('Arjun Nair', 'arjun.nair@university.edu', 'EE2022033', 'Electrical', 3, 6.9, 'inactive', '+91-9543210987', 'Block A, Hostel 2, University Campus', '2022-07-20', 'AN'),
  ('Sneha Gupta', 'sneha.gupta@university.edu', 'CS2022018', 'Computer Science', 3, 9.0, 'active', '+91-9432109876', 'Block B, Hostel 4, University Campus', '2022-07-20', 'SG'),
  ('Rohit Kumar', 'rohit.kumar@university.edu', 'BT2023011', 'Biotechnology', 2, 8.1, 'active', '+91-9321098765', 'Off-campus, Green Park', '2023-07-18', 'RK')
ON CONFLICT ("rollNo") DO NOTHING;

-- 6. Enable Row Level Security (RLS) and allow public access
-- (Required for anon key to work)

ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Allow public read/write for students
CREATE POLICY "Allow public read students" ON students FOR SELECT USING (true);
CREATE POLICY "Allow public insert students" ON students FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update students" ON students FOR UPDATE USING (true);
CREATE POLICY "Allow public delete students" ON students FOR DELETE USING (true);

-- Allow public read for users (login check)
CREATE POLICY "Allow public read users" ON users FOR SELECT USING (true);

-- Allow public insert/read for contacts
CREATE POLICY "Allow public read contacts" ON contacts FOR SELECT USING (true);
CREATE POLICY "Allow public insert contacts" ON contacts FOR INSERT WITH CHECK (true);
