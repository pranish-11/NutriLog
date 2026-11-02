require("dns").setServers(["8.8.8.8", "8.8.4.4"])
require("dotenv").config()
const express = require("express")
const app = express()
const PORT = 3001
const mongoose = require("mongoose")

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("connected to MongoDB"))
    .catch(err => console.log("MONGO ERROR:", err))


app.use(express.json())

const daysAgo =(n) => {
    const d = new Date()
    d.setDate(d.getDate() - n)
    return d.toISOString().slice(0,10)
    
}
const entries = [
    { id: 1, name: 'Roti', quantity: 2, unit: 'pcs', meal: 'Breakfast', calories: 260, protein: 8, carbs: 52, fat: 4, date: daysAgo(0) },
    { id: 2, name: 'Dal', quantity: 1, unit: 'bowl', meal: 'Lunch', calories: 180, protein: 9, carbs: 30, fat: 4, date: daysAgo(1) }
]

app.get("/api/entries", (req, res) => {
    res.json(entries)
    
})

app.post("/api/entries", (req,res) => {
    const withId = {
        ...req.body,id: Math.max(...entries.map(e => e.id) ,0) + 1
    }
    entries.push(withId)
    res.json(withId)
})

app.listen(PORT, () => {
    console.log("API running on http://localhost:" + PORT)
})


app.delete("/api/entries/:id", (req, res) => {
    const id = Number(req.params.id)
    const i = entries.findIndex(e => e.id === id)
    if (i === -1) return res.status(404).json({ error: "no entry" })
    entries.splice(i, 1)
    res.json({ ok: true })
})

app.put("/api/entries/:id", (req, res) => {
    const id = Number(req.params.id)
    const entry = entries.find(e => e.id === id)
    if (!entry) return res.status(404).json({ error: "no entry" })

    const qty = Number(req.body.quantity)
    const factor = qty / entry.quantity
    entry.quantity = qty
    entry.calories = Math.round(entry.calories * factor)
    entry.protein = Math.round(entry.protein * factor)
    entry.carbs = Math.round(entry.carbs * factor)
    entry.fat = Math.round(entry.fat * factor)
    res.json(entry)
})
