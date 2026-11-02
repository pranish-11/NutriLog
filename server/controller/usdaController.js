function search(req, res) {
    const url = "https://api.nal.usda.gov/fdc/v1/foods/search"
        + "?api_key=" + process.env.USDA_KEY
        + "&query=" + encodeURIComponent(req.query.q)
        + "&pageSize=6"
        + "&dataType=Foundation,SR Legacy"

    fetch(url)
        .then(r => r.json())
        .then(data => {
            const results = (data.foods || []).map(f => {
                const get = id => {
                    const n = f.foodNutrients.find(n => n.nutrientId === id)
                    return n ? Math.round(n.value) : 0
                }
                return {
                    name: f.description,
                    unit: "g",
                    calories: get(1008),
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