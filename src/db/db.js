import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

export async function connectDb(){
    mongoose.connect(process.env.DB_URL)
    console.log("Db is connected")
}