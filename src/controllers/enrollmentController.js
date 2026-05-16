const prisma = require("../config/prisma");



// ENROLL STUDENT INTO COURSE
const enrollStudent = async (req, res) => {
    try {

        const { studentId, courseId } = req.body;

        // CHECK STUDENT EXISTS
        const student = await prisma.student.findUnique({
            where: {
                id: Number(studentId)
            }
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // CHECK COURSE EXISTS
        const course = await prisma.course.findUnique({
            where: {
                id: Number(courseId)
            }
        });

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        // CHECK DUPLICATE ENROLLMENT
        const existingEnrollment = await prisma.enrollment.findFirst({
            where: {
                studentId: Number(studentId),
                courseId: Number(courseId)
            }
        });

        if (existingEnrollment) {
            return res.status(400).json({
                message: "Student already enrolled in this course"
            });
        }

        // CREATE ENROLLMENT
        const enrollment = await prisma.enrollment.create({
            data: {
                studentId: Number(studentId),
                courseId: Number(courseId)
            }
        });

        res.status(201).json({
            message: "Student enrolled successfully",
            enrollment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



// GET ALL ENROLLMENTS
const getAllEnrollments = async (req, res) => {
    try {

        const enrollments = await prisma.enrollment.findMany({
            include: {
                student: true,
                course: true
            }
        });

        res.status(200).json({
            enrollments
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



// GET STUDENT WITH COURSES
const getStudentCourses = async (req, res) => {
    try {

        const { studentId } = req.params;

        const student = await prisma.student.findUnique({
            where: {
                id: Number(studentId)
            },
            include: {
                enrollments: {
                    include: {
                        course: true
                    }
                }
            }
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



// GET COURSE WITH STUDENTS
const getCourseStudents = async (req, res) => {
    try {

        const { courseId } = req.params;

        const course = await prisma.course.findUnique({
            where: {
                id: Number(courseId)
            },
            include: {
                enrollments: {
                    include: {
                        student: true
                    }
                }
            }
        });

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json({
            course
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



// ASSIGN GRADE
const assignGrade = async (req, res) => {
    try {

        const { enrollmentId } = req.params;

        const { grade } = req.body;

        const enrollment = await prisma.enrollment.findUnique({
            where: {
                id: Number(enrollmentId)
            }
        });

        if (!enrollment) {
            return res.status(404).json({
                message: "Enrollment not found"
            });
        }

        const updatedEnrollment = await prisma.enrollment.update({
            where: {
                id: Number(enrollmentId)
            },
            data: {
                grade
            }
        });

        res.status(200).json({
            message: "Grade assigned successfully",
            updatedEnrollment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



module.exports = {
    enrollStudent,
    getAllEnrollments,
    getStudentCourses,
    getCourseStudents,
    assignGrade
};