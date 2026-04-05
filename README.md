# Worktime Manager – Full-Stack Attendance System

I built a production-oriented attendance management system using Laravel (API) and React (Vite).

---

## 🔎 Problem
Many small teams rely on spreadsheets for attendance tracking, which leads to:

- Manual calculation errors  
- No state control (multiple clock-ins possible)  
- Incorrect break deductions  
- Lack of user-level data isolation  
- No structured correction workflow  

---

## 💡 Solution
This system provides:

- State-controlled punch logic (working / break / finished)  
- Automatic break deduction  
- Monthly aggregation engine  
- Attendance correction request workflow  
- Secure per-user data isolation using `auth()->id()`  
- Defensive API error handling  

---

## 🏗 Tech Stack
- **Frontend:** React (Vite), React Router, Custom CSS  
- **Backend:** Laravel 12, Sanctum Authentication, RESTful API  
- **Database:** MySQL  
- **Infrastructure:** VPS (Nginx), SSH configuration, Environment separation  

---

## 🧠 Engineering Focus
- `UNIQUE(user_id, work_date)` constraint  
- State-machine based attendance logic  
- Double submission prevention  
- Validation & transaction control  
- Clean REST architecture  
- Expansion-ready structure (Admin / Payroll / SaaS)  

---

## 🚀 Deployment
- Live demo available  
- Designed for scalable deployment (VPS / AWS-ready)
