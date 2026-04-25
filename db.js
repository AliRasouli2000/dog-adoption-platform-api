const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 2000,
            connectTimeoutMS: 2000,
        });
        const connection = mongoose.connection;

        connection.on("connected", () => {
            console.log("MongoDB connected successfully");
        });

        connection.on("error", (err) => {
            console.log("MongoDB connection error." + err);
        });
    } catch (error) {
        console.log("Something went wrong!");
        console.log(error);
        throw error;
    }
};

module.exports = connectDB;
module.exports.mongoose = mongoose;