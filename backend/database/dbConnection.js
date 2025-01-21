import mongoose from "mongoose";

export const dbConnection = () => {
    console.log("Mongo URI:", process.env.MONGO_URI); // Debug line
    mongoose
        .connect(process.env.MONGO_URI, {
           
        })
        .then(() => {
            console.log("Connected to database!");
        })
        .catch((err) => {
            console.log("Some error occurred while connecting to database:", err);
        });
};
