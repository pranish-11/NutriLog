import { useState } from "react"

function AddFood({ onSave }) {

    const [query, setQuery] = useState("")
    const [results, setResults] = useState([])
    const [selected, setSelected] = useState(null)
    const [quantity, setQuantity] = useState("")
    const [meal, setMeal] = useState("Breakfast")

    function doSearch() {
        if (!query) return
        fetch("/api/foods?q=" + encodeURIComponent(query))
            .then(res => res.json())
            .then(data => {
                setResults(data)
                setSelected(null)
            })
    }

    function handleSubmit(e) {
        e.preventDefault()
        const qty = quantity ? Number(quantity) : 100
        if (!selected || !qty || qty <= 0) return   // no food picked = no save

        onSave({
            name: selected.name,
            quantity: qty,
            unit: selected.unit,
            meal: meal,
            date: new Date().toISOString().slice(0, 10),
            calories: Math.round(selected.calories * qty / 100),
            protein: Math.round(selected.protein * qty / 100),
            carbs: Math.round(selected.carbs * qty / 100),
            fat: Math.round(selected.fat * qty / 100)
        })
        setQuantity("")
        setSelected(null)
        setQuery("")
        setResults([])
    }

    return (
        <div>
            <h2>Log a Food</h2>
            <form onSubmit={handleSubmit}>
            <label>Search food (USDA database)</label>
            <div className="search-row">
                <input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); doSearch() } }} placeholder="e.g. banana, egg, oats" />
                <button type="button" onClick={doSearch}>Search</button>
            </div>

            {/* results appear under the search — click one to pick it */}
            <ul>
                {results.map((f, i) => (
                    <li key={i} className="log-entry">
                        <span>{f.name}</span>
                        <button type="button" onClick={() => { setSelected(f); setResults([]) }}>Pick</button>
                    </li>
                ))}
            </ul>

            {/* picked food confirmation */}
            {selected && <p><strong>{selected.name}</strong> — {selected.calories} kcal / 100g</p>}

            {selected && 
            <p className="live-kcal">= {Math.round(selected.calories * (Number(quantity) || 100)/100)} kcal</p>}

            <label>Quantity (g / ml)</label>
            <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} />

            <label>Meal</label>
            <select value={meal} onChange={(e) => setMeal(e.target.value)}>
                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>
                <option>Snacks</option>
            </select>

            <button type="submit">Save Food</button>
            </form>
        </div>
    );
}

export default AddFood;