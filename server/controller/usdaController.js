function search(req, res) {
    const url = "https://api.nal.usda.gov/fdc/v1/foods/search"
        + "?api_key=" + process.env.USDA_KEY
        + "&query=" + encodeURIComponent(req.query.q)
        + "&pageSize=20"
        + "&dataType=Foundation,SR Legacy"

    fetch(url)
        .then(r => r.json())
        .then(data => {
            const results = (data.foods || []).map(f => {
                const findN = id => f.foodNutrients.find(n => n.nutrientId === id)
                const get = id => {
                    const n = findN(id)
                    return n ? Math.round(n.value) : 0
                }
                const e = findN(1008) || findN(2047) || findN(2048) || findN(1062)
                const cal = e ? Math.round(e.nutrientId === 1062 ? e.value / 4.184 : e.value) : 0
                return {
                    name: f.description,
                    unit: "g",
                    calories: cal,
                    protein: get(1003),
                    carbs: get(1005),
                    fat: get(1004)
                }
            })
            res.json(results)
        })
        .catch(err => res.status(500).json({ error: err.message }))
}

module.exports = { search }