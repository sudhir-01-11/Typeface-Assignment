
import {User} from "../Models/user.model.js"
import bcrypt from 'bcryptjs'

export const register=async(req,res)=>{
    const {name,email,password}=req.body;

    if(!name || !email || !password){
        return res.status(400).json({message:"All fields are required"});
    }

    const user=await User.findOne({email});

    if(user){
        return res.status(400).json({message:"User already exists"});
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    const newuser=await User.create({
        name,
         email,
        passwordHash
    });


    return res.status(200).json({message:"User registered ",userId:newuser._id})

}

export const login= async(req,res)=>{
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if(!email || !password) {
               return res.status(400).json({message:"All fields are required"});

        }
        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

        if (!isPasswordValid) {
     return res.status(401).json({ message: "Invalid credentials" });
    }

      
      return res.status(200).json({message:"User logged in ",userId:user._id})

}





