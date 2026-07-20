import express from "express"
import isAuth from "../middleware/isAuth.js"
import { deleteNote, generateNotes } from "../controller/generate.controller.js" 
import { getMynotes, getSingleNotes } from "../controller/notes.controller.js"


const router=express.Router()

router.post("/getResponse",isAuth,generateNotes)
router.delete("/:id",isAuth,deleteNote)
router.get("/getNotes",isAuth,getMynotes)
router.get("/:id",isAuth,getSingleNotes)

export default router 