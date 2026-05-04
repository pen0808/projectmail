export default function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-header">
        <div className="skeleton-line" style={{ width: '40%' }}></div>
        <div className="skeleton-line" style={{ width: '20%' }}></div>
      </div>
      <div className="skeleton-body">
        <div className="skeleton-line" style={{ width: '100%' }}></div>
        <div className="skeleton-line" style={{ width: '80%' }}></div>
        <div className="skeleton-line" style={{ width: '60%' }}></div>
      </div>
      <div className="skeleton-footer">
        <div className="skeleton-line" style={{ width: '30%' }}></div>
        <div className="skeleton-line" style={{ width: '30%' }}></div>
      </div>
    </div>
  );
}
