import "./Header.css";

const CATEGORIES = [
  "All",
  "Vegetarian",
  "Dessert",
  "Chicken",
  "Seafood",
  "Pork",
  "Miscellaneous"
];

const AREAS = [
  "All Areas",
  "American",
  "British",
  "Canadian",
  "Chinese",
  "French",
  "Indian",
  "Japanese",
  "Malaysian"
];

export default function Header({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedArea,
  setSelectedArea,
  sortBy,
  setSortBy,
  mealsCount
}) {
  return (
    <header className="app-header">
      {/* Brand Navigation */}
      <div className="nav-container glass">
        <div className="brand-logo">
          <span className="logo-emoji">🍳</span>
          <h1 className="logo-text">Gourmet<span>Hub</span></h1>
        </div>
        
        {/* Search Bar */}
        <div className="search-wrapper">
          <svg className="search-icon" viewBox="0 0 24 24">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search by meal name, tags or ingredients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-btn" onClick={() => setSearchQuery("")}>
              &times;
            </button>
          )}
        </div>

        {/* Info count */}
        <div className="meals-indicator">
          <span className="count-badge">{mealsCount}</span>
          <span className="indicator-label">Recipes</span>
        </div>
      </div>

      {/* Advanced Filters Toolbar */}
      <div className="filters-toolbar">
        {/* Horizontal Category Scroll */}
        <div className="categories-container scroll-container">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`category-pill ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat === "All" ? "🍽️ All Categories" : cat}
            </button>
          ))}
        </div>

        {/* Dropdowns for Origin & Sorting */}
        <div className="selectors-container">
          <div className="select-wrapper">
            <label className="select-label">Origin</label>
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="glass-select"
            >
              {AREAS.map((area) => (
                <option key={area} value={area} className="select-option">
                  {area === "All Areas" ? "🌎 All Origins" : area}
                </option>
              ))}
            </select>
          </div>

          <div className="select-wrapper">
            <label className="select-label">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="glass-select"
            >
              <option value="default" className="select-option">⚡ Default</option>
              <option value="alphabetical" className="select-option">🔤 Name (A-Z)</option>
              <option value="category" className="select-option">🏷️ Category</option>
              <option value="area" className="select-option">📍 Origin</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  );
}
