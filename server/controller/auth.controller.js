import User from "../models/user.model.js"
import { generateToken } from "../utils/token.js"
export const GoogleAuth = async (req, res) => {
    try {
        const { email, name } = req.body

        let user = await User.findOne({ email })

        if (!user) {
            // Create new user

            user = await User.create({
                email,
                name
            })
        }

        const token = await generateToken(user._id)
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json(user)
    } catch (err) {
        res.status(500).json({
            message: "Error during google authentication"
        })
       
    }
}


export const logOut = async (req, res) => {
    try {
        await res.clearCookie("token")
        return res.status(200).json({
            message: "Logout successful"
        })
    } catch (err) {
        res.status(500).json({
            message: "Error during google authentication"
        })
    }
}