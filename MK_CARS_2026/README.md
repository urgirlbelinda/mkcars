# MK Cars HRMS — Full Stack Application
**X Company | HUYE District, Southern Provence**

A full-stack HR Management System built with React.js, Node.js/Express, and MySQL.

---

## Project Structure

```
MK_CARS_2026/
├── backend-project/         # Node.js + Express REST API
│   ├── config/
│   │   ├── db.js            # MySQL connection pool
│   │   └── database.sql     # Schema + seed data
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── employeeController.js
│   │   └── postController.js
│   ├── middleware/
│   │   └── auth.js          # Session-based auth guard
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── employeeRoutes.js
│   │   └── postRoutes.js
│   ├── .env
│   ├── server.js            # Express entry point
│   └── package.json
│
└── front-end/               # React.js application
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Sidebar.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── hooks/
    │   │   └── useAuth.js   # Auth context + hooks
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── EmployeeList.jsx
    │   │   ├── EmployeeForm.jsx
    │   │   └── DepartmentReport.jsx
    │   ├── utils/
    │   │   └── api.js       # Axios instance
    │   ├── App.jsx
    │   ├── index.js
    │   └── index.css
    ├── tailwind.config.js
    └── package.json
```

---

## Database Schema (mk_cars)

```
mk_post        →  PostID (PK), PostName
mk_employees   →  EmployeeID (PK), PostID (FK), FirstName, LastName,
                   Gender, DateOfBirth, Email, PhoneNumber, Position,
                   HireDate, Salary, Status, Department, Address
mk_user        →  UserID (PK), EmployeeID (FK), UserName, Password
```

---

## Setup Instructions

### Step 1 — Database

```bash
# Start MySQL and run the schema:
mysql -u root -p < backend-project/config/database.sql
```

### Step 2 — Backend

```bash
cd backend-project
npm install

# ⚠️  IMPORTANT: Run setup.js to correctly hash the admin password in MySQL.
# (The SQL file cannot safely store bcrypt hashes due to $ character escaping.)
npm run setup
# → Should print: ✅ Admin password updated successfully.

# Then start the server:
npm start
# → Runs on http://localhost:5000
```

### Step 3 — Frontend

```bash
cd front-end
npm install
npm start
# → Runs on http://localhost:3000
```

---

## API Endpoints

| Method | Endpoint                              | Auth | Description              |
|--------|---------------------------------------|------|--------------------------|
| POST   | /api/auth/login                       | No   | Login (returns session)  |
| POST   | /api/auth/logout                      | No   | Logout, clear session    |
| GET    | /api/auth/me                          | No   | Get current session user |
| GET    | /api/employees                        | Yes  | List all employees       |
| POST   | /api/employees                        | Yes  | Create employee          |
| GET    | /api/employees/:id                    | Yes  | Get employee by ID       |
| PUT    | /api/employees/:id                    | Yes  | Update employee          |
| DELETE | /api/employees/:id                    | Yes  | Delete employee          |
| GET    | /api/employees/report/by-department   | Yes  | Department summary       |
| GET    | /api/posts                            | Yes  | List all posts           |
| POST   | /api/posts                            | Yes  | Create post              |

---

## Default Login

| Username | Password  |
|----------|-----------|
| admin    | Admin@123 |

---

## Technologies Used

- **Frontend**: React.js 18, React Router v6, Axios, Tailwind CSS
- **Backend**: Node.js, Express.js, express-session, bcryptjs
- **Database**: MySQL 8, mysql2 driver
- **Auth**: Session-based (AAA — Authentication, Authorization, Accountability)
