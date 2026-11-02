require("dns").setServers(["8.8.8.8", "8.8.4.4"])
require("dotenv").config()
const express = require("express")
const app = express()
const PORT = 3001
const mongoose = require("mongoose")
const Entry =require("./Entry")

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("connected to MongoDB"))
    .catch(err => console.log("MONGO ERROR:", err))


app.use(express.json())

const daysAgo =(n) => {
    const d = new Date()
    d.setDate(d.getDate() - n)
    return d.toISOString().slice(0,10)
    
}

app.get("/api/entries", (req, res) => {
    Entry.find().then(entries => res.json(entries))
})

app.post("/api/entries", (req, res) => {
    Entry.findOne().sort({ id: -1 }).then(last => {
        const id = last ? last.id + 1 : 1
        return Entry.create({ ...req.body, id })
    })
    .then(withId => res.json(withId))
    .catch(err => res.status(500).json({ error: err.message }))
})

app.delete("/api/entries/:id", (req, res) => {
    Entry.deleteOne({ id: Number(req.params.id) }).then(r => {
        if (r.deletedCount === 0) return res.status(404).json({ error: "no entry" })
        res.json({ ok: true })
    })
})

app.put("/api/entries/:id", (req, res) => {
    const id = Number(req.params.id)
    Entry.findOne({ id }).then(entry => {
        if (!entry) return res.status(404).json({ error: "no entry" })
        const qty = Number(req.body.quantity)
        const factor = qty / entry.quantity
        entry.quantity = qty
        entry.calories = Math.round(entry.calories * factor)
        entry.protein = Math.round(entry.protein * factor)
        entry.carbs = Math.round(entry.carbs * factor)
        entry.fat = Math.round(entry.fat * factor)
        return entry.save()
    })
    .then(entry => { if (entry) res.json(entry) })
})


app.listen(PORT, () => {
    console.log("API running on http://localhost:" + PORT)
})