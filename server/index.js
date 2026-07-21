import express, { application, json } from "express"
import dotenv from "dotenv"
import connectDb from "./utils/connectDb.js"
import authRoute from "./routes/auth.routes.js"
import userRoute from "./routes/user.routes.js"
import notesRoute from "./routes/generate.route.js"
import pdfRoute from "./routes/Pdf.route.js"
import creditRoute from "./routes/payment.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import { stripeWebhook } from "./controller/payment.controller.js"
dotenv.config()

// ("ENV CHECK:", process.env.MONGODB_URL, process.env.PORT)

const app = express() 
const port = process.env.PORT || 8000
app.use(cors({
    origin: "https://ainotesclient-gnav.onrender.com", // frontend URL
    credentials: true
}))
app.post("/api/credit/webhook",express.raw({type:"application/json"}),stripeWebhook)
app.use(express.json()) 
app.use(cookieParser())

app.use("/api/auth", authRoute)
app.use("/api/user", userRoute)
app.use("/api/notes", notesRoute)
app.use("/api/pdf", pdfRoute)
app.use("/api/credit", creditRoute)
app.get("/", (req, res) => {
    res.json({ message: "Examnotes ai baackend running" }) 
})
connectDb().then(() => {
    app.listen(port, () => {
        console.log(`server running on ${port}`)   
    })
})    
