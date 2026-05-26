require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const applicationRoutes = require("./routes/applicationRoutes");

app.use("/api/applications", applicationRoutes);

app.get("/", (req, res) => {
  res.send("Job Tracker API running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const db = require("./config/db");

db.query("SELECT 1")
  .then(() => console.log("Database connected"))
  .catch(err => console.error("DB Error:", err));