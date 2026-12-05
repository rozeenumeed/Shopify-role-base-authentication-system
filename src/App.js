import express from 'express'
import { connectDb } from './db/db.js'

export const app=express()
connectDb()