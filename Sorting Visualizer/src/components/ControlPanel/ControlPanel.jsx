import { useState } from "react";
import "./ControlPanel.css";

const algorithms = [
  { key: "bubble", label: "Bubble Sort" },
  { key: "insertion", label: "Insertion Sort" },
  { key: "selection", label: "Selection Sort" },
  { key: "merge", label: "Merge Sort" },
  { key: "quick", label: "Quick Sort" },
];

const ControlPanel = ({
  onGenerate,
  onUseCustomArray,
  onReset,
  onStartSort,
  onSpeedChange,
  onAlgorithmChange,
  selectedAlgorithm,
  speed,
  isSorting,
  comparisons,
  swapCount,
  isSorted,
}) => {
  const [customInput, setCustomInput] = useState("");
  const [inputError, setInputError] = useState("");

  /**
   * Validate and submit custom array input
   */
  const handleUseArray = () => {
    setInputError("");

    if (!customInput.trim()) {
      setInputError("Please enter an array (e.g., 5, 3, 8, 1)");
      return;
    }

    // Parse comma-separated values
    const values = customInput.split(",").map((v) => v.trim());
    const numbers = [];

    for (const val of values) {
      const num = parseInt(val, 10);
      if (isNaN(num)) {
        setInputError(`"${val}" is not a valid number.`);
        return;
      }
      if (num < 1 || num > 200) {
        setInputError("Values must be between 1 and 200.");
        return;
      }
      numbers.push(num);
    }

    if (numbers.length < 2) {
      setInputError("Please enter at least 2 numbers.");
      return;
    }

    if (numbers.length > 50) {
      setInputError("Maximum 50 numbers allowed.");
      return;
    }

    onUseCustomArray(numbers);
    setCustomInput("");
  };

  /**
   * Handle Enter key in custom input
   */
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleUseArray();
    }
  };

  // Map speed value to a label
  const getSpeedLabel = (val) => {
    if (val <= 20) return "Very Slow";
    if (val <= 40) return "Slow";
    if (val <= 60) return "Medium";
    if (val <= 80) return "Fast";
    return "Very Fast";
  };

  return (
    <div className="control-panel">
      {/* Algorithm Selection */}
      <div className="control-section">
        <h3 className="section-label">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          Algorithm
        </h3>
        <div className="algorithm-chips">
          {algorithms.map(({ key, label }) => (
            <button
              key={key}
              className={`chip ${selectedAlgorithm === key ? "chip-active" : ""}`}
              onClick={() => onAlgorithmChange(key)}
              disabled={isSorting}
              title={label}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Array Controls */}
      <div className="control-section">
        <h3 className="section-label">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="9" y1="21" x2="9" y2="9" />
          </svg>
          Array Controls
        </h3>
        <div className="array-controls">
          <button
            className="btn btn-primary"
            onClick={onGenerate}
            disabled={isSorting}
            id="generate-array-btn"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
            </svg>
            Generate Random Array
          </button>

          <div className="custom-array-group">
            <div className="custom-input-row">
              <input
                type="text"
                className="custom-input"
                value={customInput}
                onChange={(e) => {
                  setCustomInput(e.target.value);
                  setInputError("");
                }}
                onKeyDown={handleKeyDown}
                placeholder="e.g., 5, 3, 8, 1, 9"
                disabled={isSorting}
                id="custom-array-input"
              />
              <button
                className="btn btn-secondary"
                onClick={handleUseArray}
                disabled={isSorting}
                id="use-array-btn"
              >
                Use Array
              </button>
            </div>
            {inputError && (
              <span className="input-error">{inputError}</span>
            )}
          </div>
        </div>
      </div>

      {/* Speed Control */}
      <div className="control-section">
        <h3 className="section-label">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          Speed: <span className="speed-label">{getSpeedLabel(speed)}</span>
        </h3>
        <div className="speed-slider-container">
          <span className="speed-mark">🐢</span>
          <input
            type="range"
            min="1"
            max="100"
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="speed-slider"
            id="speed-slider"
          />
          <span className="speed-mark">🐇</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="control-section action-buttons">
        <button
          className={`btn btn-success btn-lg ${isSorting ? "btn-sorting" : ""}`}
          onClick={onStartSort}
          disabled={isSorting || isSorted}
          id="start-sort-btn"
        >
          {isSorting ? (
            <>
              <span className="btn-spinner" />
              Sorting...
            </>
          ) : isSorted ? (
            <>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Sorted!
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Start {algorithms.find(a => a.key === selectedAlgorithm)?.label}
            </>
          )}
        </button>

        <button
          className="btn btn-danger"
          onClick={() => {
            onReset();
            setCustomInput("");
            setInputError("");
          }}
          id="reset-btn"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="1 4 1 10 7 10" />
            <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
          </svg>
          Reset All
        </button>
      </div>

      {/* Stats Display */}
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-icon stat-compare">⟷</span>
          <div className="stat-content">
            <span className="stat-value">{comparisons}</span>
            <span className="stat-label">Comparisons</span>
          </div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-icon stat-swap">⇄</span>
          <div className="stat-content">
            <span className="stat-value">{swapCount}</span>
            <span className="stat-label">Swaps</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
