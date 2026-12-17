import './PageLoader.css';

// Shown by <Suspense> while a lazy page or panel is being downloaded.
function PageLoader({ label = 'Loading page...', compact = false }) {
  return (
    <div className={`page-loader ${compact ? 'page-loader-compact' : ''}`} role="status">
      <span className="page-loader-icon" aria-hidden="true">🌱</span>
      <p>{label}</p>
    </div>
  );
}

export default PageLoader;
