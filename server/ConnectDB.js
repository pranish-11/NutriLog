const mongoose = require("mongoose")

function connectDB() {
    return mongoose.connect(process.env.MONGO_URI)
        .then(() => console.log("connected to MongoDB"))
        .catch(err => console.log("MONGO ERROR:", err))
}

module.exports = connectDB