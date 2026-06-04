import "./EmptyState.css";

export default function EmptyState({ onReset }) {
  return (
    <div className="empty-state glass">
      <div className="empty-icon-container">
        <svg viewBox="0 0 100 100" className="empty-svg-icon">
          {/* Plate */}
          <circle cx="50" cy="50" r="38" fill="none" stroke="var(--text-muted)" strokeWidth="3" strokeDasharray="6 4" />
          {/* Fork & Knife */}
          <path d="M35,30 L35,50 M32,30 L32,40 M38,30 L38,40 M35,50 L35,70" stroke="var(--text-muted)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M65,30 L65,70 M60,30 L65,45 M65,45 L65,70" stroke="var(--text-muted)" strokeWidth="2.5" strokeLinecap="round" />
          {/* Magnifying glass checking the plate */}
          <circle cx="52" cy="48" r="12" fill="var(--bg-primary)" stroke="var(--accent-amber)" strokeWidth="3" />
          <line x1="60" y1="56" x2="72" y2="68" stroke="var(--accent-amber)" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>
      <h3 className="empty-title">No Recipes Found</h3>
      <p className="empty-description">
        We couldn't find any dishes matching your current search criteria. Try adjusting your search query or reset the filters.
      </p>
      <button className="btn btn-primary" onClick={onReset}>
        Reset All Filters
      </button>
    </div>
  );
}
