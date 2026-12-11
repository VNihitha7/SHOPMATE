
const mongoose = require("mongoose");
// MongoDB connection
async function connectDB() {
    try {
        const mongoURI = process.env.MONGODB_URI;

        if (!mongoURI) {
            throw new Error("MongoDB URI is missing");
        }

        await mongoose.connect(mongoURI);

        console.log("Database connected Successfully");

    } catch (error) {
        console.log("Database connection failed:", error.message);
        throw error;
    }
}

// User Schema
const LoginSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

// User Collection
const collection = mongoose.model("users", LoginSchema);

module.exports = {
    collection,
    connectDB
};
