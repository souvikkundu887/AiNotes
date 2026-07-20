//issh file me hum database ko connect karenge 
import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)

    } catch (error) {

        console.error(`server running on ${error}`)
    }
}
export default connectDb; 