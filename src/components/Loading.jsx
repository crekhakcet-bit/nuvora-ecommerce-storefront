export default function Loading({ count = 8 }) {
  return (
    <div className="skeleton-grid" aria-label="Loading products">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="skeleton-card">
          <div className="skeleton skeleton-img" />
          <div className="skeleton skeleton-line short" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line price" />
        </div>
      ))}
    </div>
  );
}
