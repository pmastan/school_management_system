const express = require("express");
const cors = require("cors");

const app = express();

const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");

app.use(cors());
app.use(express.json());

// Student Routes
app.use("/api", studentRoutes);

// Auth Routes
app.use("/api/auth", authRoutes);

app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});