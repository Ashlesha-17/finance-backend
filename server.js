const express = require("express");
const app = express();
require("dotenv").config();

const connectDB = require("./config/db");
connectDB();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running...");
});

const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

const recordRoutes = require("./routes/recordRoutes");
app.use("/api/records", recordRoutes);

const dashboardRoutes = require("./routes/dashboardRoutes");
app.use("/api/dashboard", dashboardRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});