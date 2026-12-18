export default function SearchBar({ value, onChange, onClear }) {
  return (
    <div className="search-box">
      <input
        type="search"
        className="search-input"
        placeholder="Search products by title..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search products by title"
      />
      {value && (
        <button
          type="button"
          className="search-clear"
          onClick={onClear}
          aria-label="Clear search"
        >
          &times;
        </button>
      )}
    </div>
  );
}
