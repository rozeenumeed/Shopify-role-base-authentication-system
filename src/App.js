import express from 'express'
import { connectDb } from './db/db.js'
import cookieParser from 'cookie-parser'

export const app=express()
app.usr(express.json())
app.use(cookieParser())
connectDb()