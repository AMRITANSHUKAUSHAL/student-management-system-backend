const express = require("express");
const { enrollStudent, getAllEnrollments, getStudentCourses,getCourseStudents,assignGrade } = require("../controllers/enrollmentController");

const router = express.Router();


router.post("/",enrollStudent);
router.get("/",getAllEnrollments);
router.get("/student/:studentId",getStudentCourses);
router.get("/course/:courseId", getCourseStudents);
router.put("/:enrollmentId/grade", assignGrade);


module.exports = router;