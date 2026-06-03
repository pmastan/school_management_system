
create database school_management;
use school_management;

CREATE TABLE students (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100),
 email VARCHAR(100),
 phone VARCHAR(15),
 class_name VARCHAR(50),
 address TEXT
);

CREATE TABLE teachers (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100),
 email VARCHAR(100),
 subject VARCHAR(100)
);

CREATE TABLE attendance (
 id INT AUTO_INCREMENT PRIMARY KEY,
 student_id INT,
 attendance_date DATE,
 status ENUM('Present','Absent')
);


CREATE TABLE fees (
 id INT AUTO_INCREMENT PRIMARY KEY,
 student_id INT,
 amount DECIMAL(10,2),
 payment_status VARCHAR(50)
);

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin','teacher','student','user') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
select * from users;



