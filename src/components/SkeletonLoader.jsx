import "./SkeletonLoader.css";

export default function SkeletonLoader() {
  const skeletons = Array(8).fill(null);

  return (
    <div className="skeleton-grid">
      {skeletons.map((_, index) => (
        <div key={index} className="skeleton-card glass">
          <div className="skeleton-image shimmer-bg"></div>
          <div className="skeleton-content">
            <div className="skeleton-badges">
              <div className="skeleton-badge shimmer-bg"></div>
              <div className="skeleton-badge shimmer-bg"></div>
            </div>
            <div className="skeleton-title shimmer-bg"></div>
            <div className="skeleton-title short shimmer-bg"></div>
            <div className="skeleton-tags">
              <div className="skeleton-tag shimmer-bg"></div>
              <div className="skeleton-tag shimmer-bg"></div>
              <div className="skeleton-tag shimmer-bg"></div>
            </div>
            <div className="skeleton-footer">
              <div className="skeleton-btn shimmer-bg"></div>
              <div className="skeleton-btn shimmer-bg"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
