import express from 'express'
import { connectDb } from './db/db.js'
import cookieParser from 'cookie-parser'
import {router} from './Routes/auth.routes.js'

export const app=express()
app.use(express.json())
app.use(cookieParser())
app.use('/api/user',router)
connectDb()