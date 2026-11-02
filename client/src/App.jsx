import {useState , useEffect} from "react"
import "./App.css"
import Dashboard from "./components/Dashboard.jsx"
import { dailyTarget, sampleEntries} from "./data/sampleData.js"
import LogList from "./components/LogList.jsx";
import AddFood from "./components/AddFood.jsx";

function App() {

  const [screen , setScreen] = useState("dashboard")
  
  const [entries , setEntries] = useState([])
  useEffect(() => {
    fetch("/api/entries")
    .then(res => res.json())
    .then(data => setEntries(data))

  },[])

     const now = new Date()
  const sunday = new Date(now)
  sunday.setDate(now.getDate() - now.getDay())
   const week = [...Array(7)].map((_, i) => {

    const d = new Date(sunday)

    d.setDate(sunday.getDate() + i)
    return d.toISOString().slice(0, 10)
  })
  const [day, setDay] = useState(new Date().toISOString().slice(0, 10))

  
                                   



  let totals = {calories:0 ,protein:0, carbs:0, fat:0}
  for (const entry of entries) {

    if (entry.date == day){
      totals.calories += entry.calories
      totals.protein += entry.protein
      totals.carbs += entry.carbs
      totals.fat += entry.fat
      
    }
  }

  function handleSave(entry){
    fetch("/api/entries" , {
      method:"POST",
      headers:{"Content-Type" : "application/json"},
      body:JSON.stringify(entry)

    })

    .then(res => res.json())
    .then(withId => {
      setEntries([...entries,withId])
      setScreen("logs")
      
    })
    

  }

   function handleDelete(id) {
    fetch("/api/entries/" + id, {
      method: "DELETE"
    })
    .then(() => setEntries(entries.filter(e => e.id !== id)))
  }

  function handleUpdate(id, newQty) {
    fetch("/api/entries/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity: newQty })
    })
    .then(res => res.json())
    .then(updated => setEntries(entries.map(e => e.id === id ? updated : e)))
  }

  return(<div className="app">
    <header>
      <h1>NutriLog</h1>
      <nav>
        <button className={screen === "dashboard" ? "tab active" : "tab"} onClick={() => setScreen("dashboard")}>Dashboard</button>
        <button className={screen === "logs" ? "tab active" : "tab"} onClick={() => setScreen("logs")}>Food Logs</button>
        <button className = {screen === "addfood" ? "tab active" : "tab"} onClick = {() => setScreen("addfood")}>Add Food</button>
      </nav>
    </header>
    <div className = "day-strip"> {week.map(d => <button key = {d} className = {day === d ? "day active" : "day"}
    onClick = {() => setDay(d)}> {new Date(d).toDateString().slice(0,3)}</button>)}</div>
    <main>
      {screen === "dashboard"
        ? <Dashboard target={dailyTarget} summary={totals} day = {day} />
        : screen === "logs" ? <LogList entries={entries} day = {day} onDelete={handleDelete} onUpdate ={handleUpdate} />
        : <AddFood onSave={handleSave}/>
      }
      
    </main>

  </div>)
}


export default App;