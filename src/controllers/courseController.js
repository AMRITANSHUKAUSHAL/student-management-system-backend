const prisma = require("../config/prisma");


//Create Course
const createCourse = async(req,res)=>{
    try{

        const {title,description} = req.body;
        const course = await prisma.course.create({
            data:{
                title,
                description,
            }
        });
        res.status(201).json({
            message:"Course Created Successfully",
            course
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}


//Get All Courses

const getAllCourses = async(req,res)=>{
    try{

        const courses = await prisma.course.findMany();
        res.status(200).json({
            courses
        })

    }catch(error){
        res.status(500).json({
            message:error.meessage
        })
    }
}


//Get Course by id

const getCourseById = async(req,res)=>{
    try{    

        const {id} = req.params;
        const course = await prisma.course.findUnique({
            where:{
                id:Number(id)
            }
        });

        if(!course){
            return res.status(404).json({
                message:"Course Not Found"
            })
        }

        return res.status(200).json({
            course
        })

    }catch(error){
        return res.json({
            message:error.message
        })
    }
}


//Update Course
const updateCourse = async (req, res) => {
    try {

        const { id } = req.params;

        const { title, description } = req.body;

        const course = await prisma.course.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const updatedCourse = await prisma.course.update({
            where: {
                id: Number(id)
            },
            data: {
                title,
                description
            }
        });

        res.status(200).json({
            message: "Course updated successfully",
            updatedCourse
        });

    }catch(error){
        res.status(200).json({
            message:error.message,
        })
    }
}



const deleteCourse = async(req,res)=>{
    try{

        const {id} = req.params;
        const course = await prisma.course.findUnique({
            where:{
                id:Number(id)
            }
        });
        if(!course){
            return res.status(404).json({
                message:"Course Not Found"
            });
        }

        await prisma.course.delete({
            where:{
                id:Number(id)
            }
        });
        res.status(200).json({
            message: "Course deleted successfully"
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}


module.exports = {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse
}