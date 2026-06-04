const express = require("express");
const router = express.Router();

const {
  getStudents,
  addStudent,
  updateStudent,
  getTeachers,
  addTeacher,
   updateTeacher,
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
router.put("/students/:id", updateStudent);

/* =========================
   TEACHER ROUTES
========================= */

// GET ALL TEACHERS
router.get("/teachers", getTeachers);
router.post("/teachers", addTeacher);
router.put("/teachers/:id", updateTeacher);


/* =========================
   ATTENDANCE ROUTES
========================= */

// GET ALL ATTENDANCE
router.get("/attendance", getAttendance);
router.post("/attendance", addAttendance);



module.exports = router;