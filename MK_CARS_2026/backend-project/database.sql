

CREATE DATABASE IF NOT EXISTS mk_cars;
USE mk_cars;


CREATE TABLE IF NOT EXISTS mk_post (
  PostID INT AUTO_INCREMENT PRIMARY KEY,
  PostName VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS mk_employees (
  EmployeeID INT AUTO_INCREMENT PRIMARY KEY,
  PostID INT,
  FirstName VARCHAR(100) NOT NULL,
  LastName VARCHAR(100) NOT NULL,
  Gender ENUM('Male','Female','Other') NOT NULL,
  DateOfBirth DATE NOT NULL,
  Email VARCHAR(150) UNIQUE NOT NULL,
  PhoneNumber VARCHAR(20),
  Position VARCHAR(100),
  HireDate DATE NOT NULL,
  Salary DECIMAL(12, 2),
  Status ENUM('Active','Inactive','On Leave') DEFAULT 'Active',
  Department VARCHAR(100),
  Address TEXT,
  FOREIGN KEY (PostID) REFERENCES mk_post(PostID) ON DELETE SET NULL
);

-- --------------------------------------------------------
-- Table: mk_user
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS mk_user (
  UserID INT AUTO_INCREMENT PRIMARY KEY,
  EmployeeID INT,
  UserName VARCHAR(100) UNIQUE NOT NULL,
  Password VARCHAR(255) NOT NULL,
  FOREIGN KEY (EmployeeID) REFERENCES mk_employees(EmployeeID) ON DELETE CASCADE
);

-- --------------------------------------------------------
-- Seed Data: Posts
-- --------------------------------------------------------
INSERT INTO mk_post (PostName) VALUES
  ('HR Manager'),
  ('Sales Executive'),
  ('Stock Manager'),
  ('IT Officer'),
  ('Finance Officer'),
  ('General Manager');

-- --------------------------------------------------------
-- Seed Data: Employees
-- --------------------------------------------------------
INSERT INTO mk_employees (PostID, FirstName, LastName, Gender, DateOfBirth, Email, PhoneNumber, Position, HireDate, Salary, Status, Department, Address) VALUES
  (1, 'Belinda', 'Kanyana', 'Female', '1985-03-15', 'alice.belinda@mkcars.rw', '+250788001001', 'HR Manager', '2015-06-01', 850000.00, 'Active', 'Human Resources', 'KG 12 Ave, Kigali'),
  (2, 'Bob', 'Habimana', 'Male', '1990-07-22', 'bob.habimana@mkcars.rw', '+250788002002', 'Sales Executive', '2018-01-15', 650000.00, 'Active', 'Sales', 'KN 5 Road, Kigali'),
  (3, 'Claire', 'Mukamana', 'Female', '1992-11-08', 'claire.mukamana@mkcars.rw', '+250788003003', 'Stock Manager', '2019-03-20', 720000.00, 'Active', 'Inventory', 'KG 7 Ave, Kigali'),
  (4, 'David', 'Nshimiyimana', 'Male', '1988-05-30', 'david.nshimi@mkcars.rw', '+250788004004', 'IT Officer', '2017-09-10', 780000.00, 'Active', 'IT', 'KN 2 Ave, Kigali'),
  (5, 'Eva', 'Ingabire', 'Female', '1995-01-18', 'eva.ingabire@mkcars.rw', '+250788005005', 'Finance Officer', '2020-06-01', 700000.00, 'Active', 'Finance', 'KG 3 Road, Kigali'),
  (6, 'Frank', 'Bizimana', 'Male', '1980-09-12', 'frank.bizimana@mkcars.rw', '+250788006006', 'General Manager', '2010-01-01', 1200000.00, 'Active', 'Management', 'KG 1 Ave, Kigali');

-- --------------------------------------------------------
-- Seed Data: Users (password = "Admin@123" bcrypt hashed)
-- For testing: admin / Admin@123
-- --------------------------------------------------------
-- --------------------------------------------------------
-- Seed Data: Users
-- Password for all seed users: Admin@123
-- To regenerate hash: node -e "const b=require('bcryptjs');console.log(b.hashSync('Admin@123',10))"
-- Then UPDATE mk_user SET Password='<new_hash>' WHERE UserName='admin';
-- --------------------------------------------------------
INSERT INTO mk_user (EmployeeID, UserName, Password) VALUES
  (1, 'admin', '$2a$10$bFUWvDhvsasVKkI2jxcfB.l5pbfdbzYlirQCeniRlc7UxasFipKHu');
-- Hash verified: bcrypt("Admin@123", 10 rounds)
