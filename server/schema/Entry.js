const mongoose = require ("mongoose")
const entrySchema = new mongoose.Schema({
    name:String,
    quantity:Number,
    unit:String,
    meal:String,
    calories:Number,
    protein:Number,
    carbs:Number,
    fat:Number,
    date:String,
    id:Number,
})

module.exports = mongoose.model("Entry" , entrySchema)
