import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectUsingMongoose = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("MongoDB connected successfully");
    } catch (err) {
        console.error("MongoDB connection failed:", err);
        throw err;
    }
};
