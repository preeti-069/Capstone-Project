const User = require('../models/user.model'); // Capital U for model
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const signup = async (req,res) =>{
    try{

        const {name,email,password} = req.body;
        const existingUserWithName = await User.findOne({name});
        const existingUserWithEmail = await User.findOne({email});

        if(existingUserWithName || existingUserWithEmail){
            return res.status(400).json({
                message: existingUserWithName
                ? "UserName already taken"
                : "Email already taken"
            })
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = new User({
            name,
            email,
            password:hashedPassword
        })

        await newUser.save();

        return res.status(201).json({message:"User created succesfully!",newUser})

    }  catch(err){
        console.log("error signing up",err)
    }
}

const signin = async (req,res)=>{
    try{

        const {email,password} = req.body;
        const existingUser = await User.findOne({email});

        if(!existingUser) return res.status(404).json({message:"user not found"});

        const validPassword = await bcrypt.compare(password,existingUser.password);

        if(!validPassword) return res.status(400).json({message:"password doesnt match"});

        const TokenData = {
            id: existingUser._id,
            email: existingUser.email,
            role: existingUser.role
        }

        const token = jwt.sign(TokenData, process.env.JWT_SECRET);
        res.cookie("access_token",token,{
            httpOnly:true,
        });

        const {password:pass,...rest} = existingUser._doc;

        return res.status(200).json({message:"user logged in successfully",user: rest, token});


    }catch(err){
        return res.status(500).json({message:"error signing in"})
    }
}

const profile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

const logout = (req, res) => {
  res.clearCookie("access_token");
  res.status(200).json({ message: "Logged out successfully" });
};

module.exports = { signup, signin, profile, logout };