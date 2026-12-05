import mongoose from "mongoose";

const UserSchema= new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
    },
    email:{
     type:String,
        required:true,
        unique:true,   
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        enum:['user','artist'],
        default:'user',
    }
})

export const UserModel=mongoose.model("user",UserSchema)

// Testing AI-generated commit messages
// i am rozeen 

