const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password:"12345678",
  database: "school_management"
});

db.connect((err) => {
  if (err) {
    console.log("❌ MySQL Error:", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});

module.exports = db;