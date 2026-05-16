const jwt = require("jsonwebtoken");


const authMiddleware = async(req,res,next)=>{
    try{

        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                message:"Unauthroized"
            });
        }

        // EXTRACT TOKEN
        const token = authHeader.split(" ")[1];

        // VERIFY TOKEN
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // ATTACH USER DATA
        req.user = decoded;

        next();

    } catch (error) {

        res.status(401).json({
            message: "Invalid token"
        });
    }
}
  
module.exports = authMiddleware;