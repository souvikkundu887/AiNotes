import express from "express"
import { GoogleAuth, logOut } from "../controller/auth.controller.js"

const router=express.Router()

router.post("/google",GoogleAuth)

router.get("/logout",logOut)

export default router