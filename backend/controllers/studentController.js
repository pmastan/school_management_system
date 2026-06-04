const db = require("../config/db");

/* =========================
   STUDENTS CONTROLLERS
========================= */

// GET ALL STUDENTS
exports.getStudents = (req, res) => {
  const sql = "SELECT * FROM students";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

// ADD STUDENT
exports.addStudent = (req, res) => {
  const { name, email, phone, class_name, address } = req.body;

  const sql = `
    INSERT INTO students
    (name, email, phone, class_name, address)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [name, email, phone, class_name, address],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Student Added Successfully",
      });
    }
  );
};
// UPDATE STUDENT
exports.updateStudent = (req, res) => {
  const { id } = req.params;
  const { name, email, phone, class_name, address } = req.body;

  const sql = `
    UPDATE students
    SET
      name = ?,
      email = ?,
      phone = ?,
      class_name = ?,
      address = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [name, email, phone, class_name, address, id],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        message: "Student Updated Successfully",
      });
    }
  );
};

/* =========================
   TEACHERS CONTROLLERS
========================= */

// GET TEACHERS
exports.getTeachers = (req, res) => {
  db.query("SELECT * FROM teachers", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};
exports.addTeacher = (req, res) => {
  console.log("Received Body:", req.body);

  const { name, email, subject, mobile, address } = req.body;

  const sql =
    "INSERT INTO teachers (name, email, subject, mobile, address) VALUES (?, ?, ?, ?, ?)";

  db.query(
    sql,
    [name, email, subject, mobile, address],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        message: "Teacher Added Successfully",
      });
    }
  );
};
// UPDATE TEACHER
exports.updateTeacher = (req, res) => {
  const { id } = req.params;
  const {  name, email, subject, mobile, address } = req.body;

  const sql = `
    UPDATE teachers
    SET name = ?, email = ?, subject = ?, mobile = ?, address = ?
    WHERE id = ?
  `;

  db.query(sql, [ name, email, subject, mobile, address, id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json({
      message: "Teacher Updated Successfully",
    });
  });
};


// GET ALL ATTENDANCE
exports.getAttendance = (req, res) => {
  db.query("SELECT * FROM attendance", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

// ADD ATTENDANCE
exports.addAttendance = (req, res) => {
  const { student_id, attendance_date, status } = req.body;

  const sql =
    "INSERT INTO attendance (student_id, attendance_date, status) VALUES (?, ?, ?)";

  db.query(
    sql,
    [student_id, attendance_date, status],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Attendance Added Successfully",
      });
    }
  );
};