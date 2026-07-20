import jwt from "jsonwebtoken"

export const generateToken = async (userId) => {
    try {
        const token = jwt.sign({ userId }, process.env.JWT_SECRET_KEY, { expiresIn: "7d" })

        return token;
    } catch (err) {
        res.status(500).json({ message: "Error generating token" });
    }

}



