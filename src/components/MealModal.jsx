import { useState, useEffect } from "react";
import "./MealModal.css";

export default function MealModal({ meal, onClose }) {
  const [activeTab, setActiveTab] = useState("ingredients");

  // Handle body scroll locking and Escape key
  useEffect(() => {
    document.body.style.overflow = "hidden";
    
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!meal) return null;

  const {
    strMeal,
    strMealThumb,
    strCategory,
    strArea,
    strInstructions,
    strYoutube,
    strSource,
    strTags
  } = meal;

  // Extract ingredients and measures
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    
    if (ingredient && ingredient.trim().length > 0) {
      ingredients.push({
        name: ingredient.trim(),
        measure: measure ? measure.trim() : ""
      });
    }
  }

  // Format instructions into paragraphs/steps
  const steps = strInstructions
    ? strInstructions
        .split(/(?:\r\n|\r|\n)+/)
        .map((step) => step.trim())
        .filter((step) => step.length > 0)
    : [];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container glass" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          &times;
        </button>

        <div className="modal-layout">
          {/* Left Column: Media & Meta Info */}
          <div className="modal-media-col">
            <div className="modal-img-wrapper">
              <img src={strMealThumb} alt={strMeal} className="modal-img" />
              <div className="modal-badges">
                <span className="badge category-badge">{strCategory}</span>
                <span className="badge area-badge">📍 {strArea}</span>
              </div>
            </div>

            <h2 className="modal-title-left">{strMeal}</h2>

            {/* Source & Video Links */}
            <div className="modal-actions-list">
              {strYoutube && (
                <a
                  href={strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary link-action youtube-btn"
                >
                  <svg className="yt-icon" viewBox="0 0 24 24">
                    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.522 3.54 12 3.54 12 3.54s-7.522 0-9.388.515a3.004 3.004 0 0 0-2.11 2.108C0 8.03 0 12 0 12s0 3.97.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.478 20.46 12 20.46 12 20.46s7.522 0 9.388-.515a3.003 3.003 0 0 0 2.11-2.108C24 15.97 24 12 24 12s0-3.97-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  Watch Recipe Video
                </a>
              )}
              {strSource && (
                <a
                  href={strSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary link-action source-btn"
                >
                  <svg className="icon" viewBox="0 0 24 24">
                    <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z" />
                  </svg>
                  Original Recipe
                </a>
              )}
            </div>

            {/* Tags */}
            {strTags && (
              <div className="modal-tags">
                <span className="tags-label">Tags:</span>
                <div className="tags-list">
                  {strTags.split(",").map((tag, i) => (
                    <span key={i} className="tag-pill">
                      #{tag.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Recipe Details (Tabs) */}
          <div className="modal-details-col">
            {/* Tab Headers */}
            <div className="tab-headers">
              <button
                className={`tab-btn ${activeTab === "ingredients" ? "active" : ""}`}
                onClick={() => setActiveTab("ingredients")}
              >
                🥕 Ingredients
              </button>
              <button
                className={`tab-btn ${activeTab === "instructions" ? "active" : ""}`}
                onClick={() => setActiveTab("instructions")}
              >
                🍳 Cooking Guide
              </button>
            </div>

            {/* Tab Body */}
            <div className="tab-body">
              {activeTab === "ingredients" && (
                <div className="ingredients-tab">
                  <p className="tab-intro">What you'll need for this delicious dish:</p>
                  <ul className="ingredients-list">
                    {ingredients.map((ing, i) => (
                      <li key={i} className="ingredient-item">
                        <span className="ingredient-check">✦</span>
                        <span className="ingredient-name">{ing.name}</span>
                        <span className="ingredient-divider"></span>
                        <span className="ingredient-measure">{ing.measure}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === "instructions" && (
                <div className="instructions-tab">
                  <p className="tab-intro">Step-by-step preparation guidelines:</p>
                  <div className="steps-container">
                    {steps.map((step, i) => (
                      <div key={i} className="step-item">
                        <div className="step-number">{i + 1}</div>
                        <div className="step-text">{step}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
