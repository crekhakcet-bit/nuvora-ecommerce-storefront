export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <select
      className="filter-select"
      value={selectedCategory}
      onChange={(e) => onSelectCategory(e.target.value)}
      aria-label="Filter by category"
    >
      <option value="all">All Categories</option>
      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
}
