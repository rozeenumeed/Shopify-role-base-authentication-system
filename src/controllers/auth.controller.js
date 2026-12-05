import { UserModel } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

import jwt from "jsonwebtoken";
import express from 'express'

const router = express.Router()
dotenv.config()

export async function UserRegistration(req,res){
   const alreadtExist=await UserModel.findOne({
    $or:[
        {username:req.body.username},
        {email:req.body.email}
    ]
})
if(alreadtExist){
   return  res.status(409).json({
        message:"User already exist"
    })
}
 const user = await UserModel.create({
    ...req.body,
    password: await bcrypt.hash(req.body.password, 10)
})

const token=jwt.sign({
    id:user._id,
    role:user.role
},process.env.TOKEN_KEY)

res.cookie("token",token)

res.status(200).json({
    message:"Token is created"
})

  


}


