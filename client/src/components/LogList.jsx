import { useState } from "react";
import LogEntry from "./LogEntry"

function LogList({entries , day , onDelete , onUpdate}){
 
    const meals = ['Breakfast', 'Lunch', 'Dinner', 'Snacks']
    return(
        <div className = "food-logs">
            <h2>Food Logs</h2>
            {meals.map(meal =>(
                <section key = {meal}>
                    <h3>{meal}</h3>
                    <ul>
                        {entries
                        .filter(e => e.meal === meal && e.date === day)
                        .map(entry => <LogEntry key = {entry.id} entry = {entry} onDelete = {onDelete} onUpdate={onUpdate}>
                     
                        </LogEntry>)
                      
                        }
                        
                    </ul>
                </section>
            ))}

        </div>
    );
};

export default LogList;

