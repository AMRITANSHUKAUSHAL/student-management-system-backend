const prisma = require("../config/prisma");

//Create Student
const createStudent = async(req,res)=>{
    
    try{

        const {name,email,age} = req.body;
        const existingStudent = await prisma.student.findUnique({
            where:{
                email
            }
        });
        if(existingStudent){
            return res.status(400).json({
                message:"Student already exists"
            });
        }

        const student = await prisma.student.create({
            data:{
                name,
                email,
                age,
            }
        })

        res.status(201).json({
            message:"Student Created Successfully",
            student,
        })

    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}


//Get All Students
const getAllStudents = async(req,res)=>{
    try{

       const search = req.query.search || "";

        //Pagination

       const page = Number(req.query.page) || 1;
       const limit = Number(req.query.limit) || 5;

       //Skip Formula
       const skip = (page-1)*limit;

       const sortBy = req.query.sortBy || "id";
       const order = req.query.order || "asc"

       //Fetch Students

       const students = await prisma.student.findMany({
        where:{
            OR:[
                {
                    name:{
                        contains:search
                    }
                },
                {   
                    email:{
                        contains:search
                    }
                }
            ]
        },
        orderBy:{
            [sortBy]:order
        },
         //Pagination
        skip:skip,
        take:limit
       });

       //Total Student Count
       const totalStudents = await prisma.student.count({
            where:{
                OR:[
                    {
                        name:{
                            contains:search
                        }
                    },
                    {
                        email:{
                            contains:search
                        }
                    }
                ]
            }
       });
       
       res.status(200).json({
            currentPage:page,
            totalPages:Math.ceil(totalStudents/limit),
            totalStudents,
            students
       })

    }catch(error){
        res.status(500).json({
            message:error.message,
        });
    }
}



//Get Single Student

const getStudentById = async(req,res)=>{
    try{

        const {id} = req.params;
        const student = await prisma.student.findUnique({
            where:{
                id:Number(id)
            }
        });

        if(!student){
            return res.status(404).json({
                message:"Student Not Found"
            });
        }

        res.status(200).json({
            student
        })

    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}



//Update Student

const updateStudent = async(req,res)=>{
    try{

        const {id} = req.params;
        const {name,email,age} = req.body;

        const student = await prisma.student.findUnique({
            where:{
                id:Number(id)
            }
        });
        if(!student){
            return res.status(404).json({
                message:"Student Not Found"
            });
        }

        const updatedStudent = await prisma.student.update({
            where:{
                id:Number(id)
            },
            data:{
                name,
                email,
                age
            }
        })

        res.status(200).json({
            message:"Student Updated Successfully",
            updateStudent,
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
}


// Delete Student


const deleteStudent = async(req,res)=>{
    try{

        const {id} = req.params;
        const student = await prisma.student.findUnique({
            where:{
                id:Number(id)
            }
        });

        if(!student){
            return res.status(404).json({
                message:"Student Not Found"
            })
        }

        await prisma.student.delete({
            where:{
                id:Number(id)
            }
        });

        res.status(200).json({
            message:"Student Deleted Successfully"
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}


module.exports={
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
}