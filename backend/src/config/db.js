import mongoose from "mongoose"
import { ENV } from "./env.js"

export const connectDB = async () => {
    try {
        await mongoose.connect(ENV.MONGO_URI)
        console.log("Connected to DB sucessfully👍");
            
    } catch (error) {
        console.log("Error connecting Database", error)
        process.exit(1)
    }
}