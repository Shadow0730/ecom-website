import mongoose from "mongoose";

mongoose.connection.on("connected", () => {
    console.log("MongoDB connected successfully");
})

// Reuse one connection across serverless invocations; never crash the process on failure.
let connecting = null;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) return;
    if (!connecting) {
        connecting = mongoose.connect(`${process.env.MONGODB_URI}/ecom-website`)
            .catch((error) => {
                console.error("MongoDB connection failed:", error.message);
                connecting = null; // allow the next request to retry
            });
    }
    await connecting;
}

export default connectDB;
