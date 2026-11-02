const Entry = require("../schema/Entry")

function list(req, res) {
    Entry.find().then(entries => res.json(entries))
}

function create(req, res) {
    Entry.findOne().sort({ id: -1 }).then(last => {
        const id = last ? last.id + 1 : 1
        return Entry.create({ ...req.body, id })
    })
    .then(withId => res.json(withId))
    .catch(err => res.status(500).json({ error: err.message }))
}

function remove(req, res) {
    Entry.deleteOne({ id: Number(req.params.id) }).then(r => {
        if (r.deletedCount === 0) return res.status(404).json({ error: "no entry" })
        res.json({ ok: true })
    })
}

function update(req, res) {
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
}

module.exports = { list, create, remove, update }