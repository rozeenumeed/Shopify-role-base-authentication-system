import { UserModel } from "../models/user.model";
import express from 'express'

const router = express.Router()
const alreadtExist=UserModel.findOne({
    $or:[
        {username:req.body.username},
        {email:request.body.email}
    ]
})

