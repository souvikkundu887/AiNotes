import express from "express"
import isAuth from "../middleware/isAuth.js"
import { pdfDownload } from "../controller/pdf.conroller.js"


const router=express.Router()

router.post("/downloadpdf",isAuth,pdfDownload)

export default router