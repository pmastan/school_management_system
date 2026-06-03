const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ================= SIGNUP =================
exports.signup = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    // Check if user already exists
    const checkUser = "SELECT * FROM users WHERE email = ?";

    db.query(checkUser, [email], async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length > 0) {
        return res.status(400).json({
          message: "User already exists",
        });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      const sql =
        "INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)";

      db.query(
        sql,
        [name, email, hashedPassword, role],
        (err, result) => {
          if (err) {
            return res.status(500).json(err);
          }

          res.status(201).json({
            success: true,
            message: "User Registered Successfully",
          });
        }
      );
    });
  } catch (error) {
    res.status(500).json(error);
  }
};


// ================= LOGIN =================
exports.login = (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], async (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({
        message: "User Not Found",
      });
    }

    const user = result[0];

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid Password",
      });
    }

    // create JWT token
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      "MY_SECRET_KEY_123", // better than "secretkey"
      {
        expiresIn: "1d",
      }
    );

    res.json({
      message: "Login Successful",
      token,
      role: user.role,
      user,
    });
  });
};