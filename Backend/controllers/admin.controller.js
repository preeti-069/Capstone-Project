const user = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const createAdmin = async (req,res) =>{
    try{

        const {name,email,password} = req.body;
        const existingUserWithEmail = await user.findOne({email});

        if(existingUserWithEmail){
            return res.status(400).json({message:"user already exists"})
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const newAdmin = new user({
            name,
            email,
            password:hashedPassword,
            role:"admin"
        })

        await newAdmin.save();

        return res.status(201).json({message:"Admin created succesfully!",newAdmin})

    }  catch(err){
        console.log("error signing up",err)
    }
}

module.exports = {createAdmin};