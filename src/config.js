
const mongoose = require("mongoose");

const connect = mongoose.connect(
    "mongodb+srv://shopmate_user:nihitha2806shopmate@cluster0.1jmpx34.mongodb.net/Login-tut?compressors=zlib"
);

connect.then(() => {
    console.log("Database connected Successfully");
})
.catch((error) => {
    console.log("Database cannot be connected", error);
});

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

const collection = new mongoose.model("users", LoginSchema);

module.exports = collection;
