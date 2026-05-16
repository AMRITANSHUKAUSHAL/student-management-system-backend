const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const authRoutes = require("./routes/authRoutes");



app.get("/",(req,res)=>{
    res.json({
        message:"Student Management API is Running"
    });
});

app.use("/students",studentRoutes);
app.use("/courses",courseRoutes);
app.use("/enrollments",enrollmentRoutes);
app.use("/auth",authRoutes);

module.exports = app;