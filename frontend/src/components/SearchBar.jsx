export default function SearchBar({ value, onChange, onClear }) {
  return (
    <div className="search-field">
      <span className="search-icon" aria-hidden="true">🔍</span>
      <label className="visually-hidden" htmlFor="student-search">Search students by name</label>
      <input
        id="student-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by name..."
        autoComplete="off"
      />
      {value && (
        <button
          className="search-clear"
          type="button"
          onClick={onClear}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}
