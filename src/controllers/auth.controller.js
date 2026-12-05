import { UserModel } from "../models/user.model";
import express from 'express'

const router = express.Router()

export async function UserRegistration(){
   const alreadtExist=UserModel.findOne({
    $or:[
        {username:req.body.username},
        {email:request.body.email}
    ]
})
}


