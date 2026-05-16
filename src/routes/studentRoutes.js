const express = require("express");
const { createStudent, getAllStudents, getStudentById, updateStudent, deleteStudent } = require("../controllers/studentController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();


router.post("/",authMiddleware,roleMiddleware("ADMIN","TEACHER"),createStudent);
router.get("/",authMiddleware,getAllStudents);
router.get("/:id",authMiddleware,getStudentById);
router.put("/:id",authMiddleware,updateStudent);
router.delete("/:id",authMiddleware,roleMiddleware("ADMIN"),deleteStudent)


module.exports = router;