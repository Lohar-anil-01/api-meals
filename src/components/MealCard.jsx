import "./MealCard.css";

export default function MealCard({ meal, onViewRecipe }) {
  const { strMeal, strMealThumb, strCategory, strArea, strTags, strYoutube } = meal;

  // Split tags string into an array, filter out empty ones
  const tagsList = strTags
    ? strTags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0)
        .slice(0, 3) // Limit to 3 tags max to avoid overflow
    : [];

  return (
    <article className="meal-card glass">
      {/* Thumbnail Header */}
      <div className="card-media">
        <img src={strMealThumb} alt={strMeal} loading="lazy" className="meal-image" />
        <div className="media-overlay"></div>
        
        {/* Floating Category and Area Badges */}
        <div className="badge-wrapper">
          <span className="badge category-badge">{strCategory}</span>
          <span className="badge area-badge">📍 {strArea}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="card-body">
        <h3 className="meal-title" title={strMeal}>{strMeal}</h3>
        
        {/* Tags */}
        <div className="tags-container">
          {tagsList.length > 0 ? (
            tagsList.map((tag, i) => (
              <span key={i} className="tag-pill">
                #{tag}
              </span>
            ))
          ) : (
            <span className="tag-pill empty">#Gourmet</span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="card-actions">
          {strYoutube && (
            <a
              href={strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary icon-btn"
              title="Watch Recipe video on YouTube"
            >
              <svg className="yt-icon" viewBox="0 0 24 24">
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.522 3.54 12 3.54 12 3.54s-7.522 0-9.388.515a3.004 3.004 0 0 0-2.11 2.108C0 8.03 0 12 0 12s0 3.97.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.478 20.46 12 20.46 12 20.46s7.522 0 9.388-.515a3.003 3.003 0 0 0 2.11-2.108C24 15.97 24 12 24 12s0-3.97-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <span>Watch</span>
            </a>
          )}
          <button
            onClick={() => onViewRecipe(meal)}
            className="btn btn-primary view-recipe-btn"
          >
            View Recipe
          </button>
        </div>
      </div>
    </article>
  );
}
