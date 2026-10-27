import { useState } from "react";

function LogEntry({ entry , onDelete , onUpdate }) {

    const [isEditing , setIsEditing] = useState(false)
    const [newQty , setNewQty] = useState("")

    function startEdit() {
        setNewQty(String(entry.quantity))
        setIsEditing(true)
    }

    function saveEdit() {
        const qty = Number(newQty)
        if (!qty || qty <= 0) return
        onUpdate(entry.id,qty)
        setIsEditing(false)

    }

    if (isEditing){
        return(<li className = "log-entry"> {entry.name}
        <input type = "number" value={newQty} onChange = {(e)=> setNewQty(e.target.value)}/> 
        {entry.unit} <button onClick = {() => setIsEditing(false)}>Cancel</button> <button onClick = {saveEdit}>Save</button></li>)
       
    }
 
    return (
        <li className="log-entry">
            {entry.name} - {entry.quantity} {entry.unit} - {entry.calories} kcal

            <button onClick ={() => onDelete(entry.id)}>Delete</button>
            <button onClick = {startEdit}>Edit</button>
            

        </li>
    )
}

export default LogEntry;