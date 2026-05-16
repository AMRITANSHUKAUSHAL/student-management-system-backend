const prisma = require("../config/prisma");

const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");


//Register
const register = async(req,res)=>{
    try{

        const {name,email,password,role} = req.body;
        
        //check if user exists
        const existingUser = await prisma.user.findUnique({
            where:{
                email
            }
        });
        if(existingUser){
            return res.status(400).json({
                message:"User already exists"
            });
        }

        //Hashed password
        const hashedPassword = await bcrypt.hash(password,10);

        //Create User
        const user = await prisma.user.create({
            data:{
                name,
                email,
                password:hashedPassword,
                role
            }
        })

        res.status(201).json({
            message:"User Registered Successfully",
            user:{
                id:user.id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        }); 

    }catch(err){
        res.status(500).json({
            message:err.message
        });
    }
}


//Login

const login = async(req,res)=>{
    try{

        const {email,password} = req.body;

        //Find User
        const user = await prisma.user.findUnique({
            where:{
                email
            }
        });

        if(!user){
            return res.status(400).json({
                message:"Invalid Credentials"
            });
        }

        //Check password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if(!isPasswordCorrect){
            return res.status(400).json({
                message:"Invalid Credentials"
            });
        }

        //Access Token
        const accessToken = jwt.sign(
            {
                id:user.id,
                role:user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"15m"
            }
        );

        //Refresh Token
        const refreshToken = jwt.sign(
            {
                id:user.id
            },
            process.env.REFRESH_TOKEN_SECRET,
            {
                expiresIn:"7d"
            }
        )

        res.status(200).json({
            message:"Login Successfully",
            accessToken,
            refreshToken,
            user:{
                id:user.id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
}

// REFRESH TOKEN

const refreshAccessToken = async(req,res)=>{
    try{    

        const {refreshToken} = req.body;

        if(!refreshToken){
            return res.statu(401).json({
                message:"Refresh Token Required"
            });
        }

        //verify refresh token
        const decoded = jwt.verify(
            refreshToken,
            process.env.REFRESH_TOKEN_SECRET
        );


        //Generate New Access Token

        const newAcessToken = jwt.sign(
            {
                id:decoded.id
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"15m"
            }
        );

        res.status(200).json({
            accessToken:newAcessToken
        });

    }catch(error){
        res.status(401).json({
            message: "Invalid refresh token"
        });
    }
}

module.exports = {
    register,
    login,
    refreshAccessToken
}