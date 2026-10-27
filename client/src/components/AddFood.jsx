import { useState } from "react";
import {sampleFoods} from "../data/sampleData.js"

function AddFood({onSave}) {

    const[foodId , setFoodId ] = useState("1")
    const[quantity,setQuantity] = useState("")
    const [meal, setMeal] = useState("Breakfast")


function handleSubmit(e) {

    e.preventDefault()

    const food = sampleFoods.find(f => f.id === Number(foodId))
    const qty = Number(quantity)
    if (!qty || qty <= 0) return

    onSave({
        name:food.name,
        quantity:qty,
        unit:food.unit,
        meal:meal,
        date: new Date().toISOString().slice(0,10),

        calories: Math.round(food.calories * qty /100),
        protein: Math.round(food.protein * qty /100),
        carbs: Math.round(food.carbs * qty /100),
        fat: Math.round(food.fat * qty /100),


    })

    setQuantity("")

}

function handleDelete(id){
    setEntries(entries.filter(e => e.id !==id))
    
}


    return(
        <div> 
            <h2>Log a Food</h2>
            <form onSubmit = {handleSubmit}>
            <label>Food</label>
            <select value = {foodId} onChange = {(e) => setFoodId(e.target.value)}>
                {sampleFoods.map(food => <option key = {food.id} value = {food.id}>{food.name}</option>)}

            </select>
            <label>Quantity (g.ml)</label>
            <input type = "number" value = {quantity} onChange = {(e) => setQuantity(e.target.value)} />
            <label>Meal</label>
            <select value = {meal} onChange = {(e) => setMeal(e.target.value)}>

                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>
                <option>Snacks</option>
                </select>
                <button type = "submit">Save Food</button>

                </form>
                

           
        </div>
    );

    
}

export default AddFood;