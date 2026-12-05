import express from 'express'
export const router=express.Router()
import { UserRegistration,UserLogin } from '../controllers/auth.controller.js'

router.post("/register",UserRegistration)
router.post("/login",UserLogin)