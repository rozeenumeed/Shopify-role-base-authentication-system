import express from 'express'
export const router=express.Router()
import { UserRegistration } from '../controllers/auth.controller.js'

router.post("/register",UserRegistration)