const daysAgo = (n) => {
  const d = new Date()
  d.setDate(d.getDate() - n) 
  return d.toISOString().slice(0,10)

}


export const dailyTarget = 3000
export const sampleEntries = [
  { id: 1, name: 'Roti', quantity: 2, unit: 'pcs', meal: 'Breakfast',
    calories: 260, protein: 8, carbs: 52, fat: 4, date: daysAgo(0) },
  { id: 2, name: 'Dal', quantity: 1, unit: 'bowl', meal: 'Lunch',
    calories: 180, protein: 9, carbs: 30, fat: 4, date: daysAgo(0) },
  { id: 3, name: 'Rice', quantity: 200, unit: 'g', meal: 'Lunch',
    calories: 260, protein: 5, carbs: 57, fat: 1, date: daysAgo(0) },
  { id: 4, name: 'Egg', quantity: 2, unit: 'pcs', meal: 'Dinner',
    calories: 156, protein: 13, carbs: 1, fat: 11, date: daysAgo(1) },
  { id: 5, name: 'Milk', quantity: 250, unit: 'ml', meal: 'Snacks',
    calories: 125, protein: 8, carbs: 12, fat: 6, date: daysAgo(1) },
  { id: 6, name: 'Oats', quantity: 100, unit: 'g', meal: 'Breakfast',
    calories: 389, protein: 17, carbs: 66, fat: 7, date: daysAgo(2) },
  { id: 7, name: 'Chicken', quantity: 150, unit: 'g', meal: 'Lunch',
    calories: 248, protein: 47, carbs: 0, fat: 5, date: daysAgo(2) },
  { id: 8, name: 'Banana', quantity: 120, unit: 'g', meal: 'Snacks',
    calories: 107, protein: 1, carbs: 28, fat: 0, date: daysAgo(1) },
  { id: 10, name: 'Dal', quantity: 200, unit: 'g', meal: 'Dinner',
    calories: 232, protein: 14, carbs: 40, fat: 1, date: daysAgo(2) },
]

export const sampleFoods = [
  {id:1 , name: "Rice" , unit:"g" , calories:130 , protein:2.7 , carbs:28 , fat:0.3},
  { id: 2, name: 'Dal',     unit: 'g',  calories: 116, protein: 7,   carbs: 20, fat: 0.4 },
  { id: 3, name: 'Chicken', unit: 'g',  calories: 165, protein: 31,  carbs: 0,  fat: 3.6 },
  { id: 4, name: 'Milk',    unit: 'ml', calories: 61,  protein: 3.2, carbs: 4.8, fat: 3.3 },
  { id: 5, name: 'Banana',  unit: 'g',  calories: 89,  protein: 1.1, carbs: 23, fat: 0.3 },
  { id: 6, name: 'Oats',    unit: 'g',  calories: 389, protein: 17,  carbs: 66, fat: 7 },
  
]

export const todaySummary = { calories: 700, protein: 22, carbs: 139, fat: 9 }