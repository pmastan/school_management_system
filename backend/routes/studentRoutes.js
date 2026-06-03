const express = require("express");
const router = express.Router();

const {
  getStudents,
  addStudent,
  getTeachers,
  addTeacher,
  getAttendance,
    addAttendance,
} = require("../controllers/studentController");


/* =========================
   STUDENT ROUTES
========================= */

// GET ALL STUDENTS
router.get("/students", getStudents);

// ADD STUDENT
router.post("/students", addStudent);


/* =========================
   TEACHER ROUTES
========================= */

// GET ALL TEACHERS
router.get("/teachers", getTeachers);
router.post("/teachers", addTeacher);


/* =========================
   ATTENDANCE ROUTES
========================= */

// GET ALL ATTENDANCE
router.get("/attendance", getAttendance);
router.post("/attendance", addAttendance);



module.exports = router;