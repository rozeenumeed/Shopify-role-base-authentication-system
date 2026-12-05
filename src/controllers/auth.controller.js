import { UserModel } from "../models/user.model";
import express from 'express'

const router = express.Router()

export async function UserRegistration(req,res){
   const alreadtExist=await UserModel.findOne({
    $or:[
        {username:req.body.username},
        {email:request.body.email}
    ]
})
if(alreadtExist){
   return  res.status(409).json({
        message:"User already exist"
    })
}
 
const user=await UserModel.create(req.body)
}


