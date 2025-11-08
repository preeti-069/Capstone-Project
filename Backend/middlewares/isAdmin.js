const user = require("../models/user.model")

const isAdmin = (req,res,next) =>{
    if(req.user.role !== "admin"){
        return res.status(403).json({message:"Access Denied. Admins only"})
    }
    next();
}

module.exports = {isAdmin};