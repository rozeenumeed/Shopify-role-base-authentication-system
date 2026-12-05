import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

export async function connectDb(){
    try{
      await mongoose.connect(process.env.DB_URL)
       console.log("Db is connected")
    }
    catch(err){
        console.log("Database connecton error",err)
    }
   
}