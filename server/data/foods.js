// Approximate values; they change with the recipe
const rows = [
  ["roti", "Roti (1)", 110, 3],
  ["rice", "Cooked rice (1 bowl)", 200, 4],
  ["dal", "Dal (1 bowl)", 180, 9],
  ["rajma", "Rajma (1 bowl)", 220, 11],
  ["chole", "Chole (1 bowl)", 260, 11],
  ["paneer", "Paneer (100 g)", 280, 18],
  ["curd", "Curd (1 bowl)", 100, 6],
  ["milk", "Milk (1 glass)", 150, 8],
  ["egg", "Boiled egg (1)", 75, 6],
  ["chicken", "Chicken breast (100 g)", 165, 31],
  ["idli", "Idli (2)", 140, 4],
  ["dosa", "Plain dosa (1)", 170, 4],
  ["poha", "Poha (1 plate)", 250, 5],
  ["banana", "Banana (1)", 105, 1],
  ["peanuts", "Peanuts (30 g)", 170, 8],
];

export default rows.map(([id, name, calories, protein]) => ({ id, name, calories, protein }));
