require("dns").setServers(["8.8.8.8", "8.8.4.4"])
require("dotenv").config()
const express = require("express")
const connectDB = require("./ConnectDB")
const entryRouter = require("./routes/entryRouter")
const foodRouter = require("./routes/foodRouter")
const app = express()
const PORT = 3001

connectDB()

app.use(express.json())
app.use(entryRouter)
app.use(foodRouter)

app.listen(PORT, () => {
    console.log("API running on http://localhost:" + PORT)
})