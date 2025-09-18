export default function FoodCard({ food }) {
  return (
    <div className="border rounded-lg shadow-sm p-4 hover:shadow-md transition">
      <h3 className="text-lg font-semibold">{food.name}</h3>
      <p className="text-sm text-gray-600">Calories: {food.calories}</p>
      <p className="text-sm text-gray-600">Protein: {food.protein} g</p>
      <p className="text-sm text-gray-600">Carbs: {food.carbs} g</p>
      <p className="text-sm text-gray-600">Fat: {food.fat} g</p>
    </div>
  );
}
