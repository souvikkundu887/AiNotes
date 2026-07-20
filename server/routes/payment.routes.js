import express from "express"
import isAuth from "../middleware/isAuth.js"
import { createCreditsOrder } from "../controller/payment.controller.js"


const router=express.Router()

router.post("/order",isAuth,createCreditsOrder)

export default router