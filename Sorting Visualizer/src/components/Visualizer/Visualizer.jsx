import "./Visualizer.css";

const Visualizer = ({ array, comparing, swapping, sorted, algorithmInfo }) => {
  const maxVal = Math.max(...array, 1);

  const getBarClass = (index) => {
    if (sorted.includes(index)) return "bar bar-sorted";
    if (swapping.includes(index)) return "bar bar-swapping";
    if (comparing.includes(index)) return "bar bar-comparing";
    return "bar";
  };

  return (
    <div className="visualizer-card">
      <div className="visualizer-header">
        <h2 className="visualizer-title">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="14" width="4" height="7" rx="1" />
            <rect x="10" y="8" width="4" height="13" rx="1" />
            <rect x="17" y="3" width="4" height="18" rx="1" />
          </svg>
          Array Visualization
        </h2>
        <div className="legend">
          <div className="legend-item"><span className="legend-dot legend-default" /><span>Default</span></div>
          <div className="legend-item"><span className="legend-dot legend-comparing" /><span>Comparing</span></div>
          <div className="legend-item"><span className="legend-dot legend-swapping" /><span>Swapping</span></div>
          <div className="legend-item"><span className="legend-dot legend-sorted" /><span>Sorted</span></div>
        </div>
      </div>

      <div className="bars-container" id="bars-container">
        {array.map((value, index) => (
          <div
            key={index}
            className={getBarClass(index)}
            style={{
              height: `${Math.max((value / maxVal) * 100, 5)}%`,
              width: `${Math.max(100 / array.length - 1, 1)}%`,
            }}
          >
            {array.length <= 30 && <span className="bar-label">{value}</span>}
          </div>
        ))}
      </div>

      {algorithmInfo && (
        <div className="algo-info">
          <h3>{algorithmInfo.name}</h3>
          <p className="algo-description">{algorithmInfo.description}</p>
          <div className="complexity-grid">
            <div className="complexity-item"><span className="complexity-label">Best</span><span className="complexity-value">{algorithmInfo.timeComplexity.best}</span></div>
            <div className="complexity-item"><span className="complexity-label">Average</span><span className="complexity-value">{algorithmInfo.timeComplexity.average}</span></div>
            <div className="complexity-item"><span className="complexity-label">Worst</span><span className="complexity-value">{algorithmInfo.timeComplexity.worst}</span></div>
            <div className="complexity-item"><span className="complexity-label">Space</span><span className="complexity-value">{algorithmInfo.spaceComplexity}</span></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Visualizer;
