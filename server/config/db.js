import mongoose from "mongoose";

export const connectDB = async () => {
    mongoose
    .connect(process.env.MONGO_URI, {
        dbName: "management_system",
    })
    .then(() => {
        console.log("Connected to databse.");
    })
    .catch((err) => {
        console.log("Database connection failed.", err);
    });
};