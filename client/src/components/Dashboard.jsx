

function Dashboard({target,summary, day}) {
    return(
        <div className= "dashboard">
            <h2>{day === new Date().toISOString().slice(0, 10) ? "Today's Intake" :new Date(day).toDateString().slice(0,3) + "'s Intake"}</h2>
            <p>{summary.calories} / {target} kcal</p>
            <p>{target - summary.calories} kcal remaining</p>
            <p>Protein {summary.protein} g | Carbs {summary.carbs} g | Fat {summary.fat} g</p>

        </div>
    );
};
export default Dashboard;