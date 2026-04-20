import { useState, useRef, useCallback, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import ControlPanel from "../ControlPanel/ControlPanel";
import Visualizer from "../Visualizer/Visualizer";
import { bubbleSort, bubbleSortInfo } from "../../algorithms/bubbleSort";
import { insertionSort, insertionSortInfo } from "../../algorithms/insertionSort";
import { selectionSort, selectionSortInfo } from "../../algorithms/selectionSort";
import { mergeSort, mergeSortInfo } from "../../algorithms/mergeSort";
import { quickSort, quickSortInfo } from "../../algorithms/quickSort";
import { playCompareSound, playSwapSound, playCompleteSound } from "../../utils/sound";
import "./Dashboard.css";

// Algorithm map for easy lookup
const ALGORITHMS = {
  bubble: { fn: bubbleSort, info: bubbleSortInfo },
  insertion: { fn: insertionSort, info: insertionSortInfo },
  selection: { fn: selectionSort, info: selectionSortInfo },
  merge: { fn: mergeSort, info: mergeSortInfo },
  quick: { fn: quickSort, info: quickSortInfo },
};

// Generate a random array of given size
const generateRandomArray = (size = 25) => {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 180) + 10);
};

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  // Core state
  const [array, setArray] = useState(() => generateRandomArray());
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("bubble");
  const [speed, setSpeed] = useState(50);
  const [isSorting, setIsSorting] = useState(false);
  const [isSorted, setIsSorted] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Animation state
  const [comparing, setComparing] = useState([]);
  const [swapping, setSwapping] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [comparisons, setComparisons] = useState(0);
  const [swapCount, setSwapCount] = useState(0);

  // Ref to control animation cancellation
  const sortingRef = useRef(false);
  const timeoutRef = useRef(null);

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      sortingRef.current = false;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Calculate delay from speed (1=slowest, 100=fastest)
  const getDelay = useCallback(() => {
    return Math.max(500 - speed * 4.5, 5);
  }, [speed]);

  // Generate new random array
  const handleGenerate = useCallback(() => {
    const newArray = generateRandomArray();
    setArray(newArray);
    setComparing([]);
    setSwapping([]);
    setSorted([]);
    setComparisons(0);
    setSwapCount(0);
    setIsSorted(false);
  }, []);

  // Use custom array from input
  const handleUseCustomArray = useCallback((numbers) => {
    setArray(numbers);
    setComparing([]);
    setSwapping([]);
    setSorted([]);
    setComparisons(0);
    setSwapCount(0);
    setIsSorted(false);
  }, []);

  // Reset everything
  const handleReset = useCallback(() => {
    sortingRef.current = false;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsSorting(false);
    setIsSorted(false);
    setComparing([]);
    setSwapping([]);
    setSorted([]);
    setComparisons(0);
    setSwapCount(0);
    setArray(generateRandomArray());
  }, []);

  // Start sorting animation
  const handleStartSort = useCallback(async () => {
    const algorithm = ALGORITHMS[selectedAlgorithm];
    if (!algorithm) return;

    // Generate all animation frames
    const frames = algorithm.fn([...array]);
    if (!frames || frames.length === 0) return;

    setIsSorting(true);
    sortingRef.current = true;

    // Play through each frame with delay
    for (let i = 0; i < frames.length; i++) {
      if (!sortingRef.current) break; // Check for cancellation

      const frame = frames[i];
      setArray(frame.array);
      setComparing(frame.comparing || []);
      setSwapping(frame.swapping || []);
      setSorted(frame.sorted || []);
      setComparisons(frame.comparisons);
      setSwapCount(frame.swaps);

      // Play sounds
      if (soundEnabled) {
        if (frame.comparing && frame.comparing.length > 0) {
          playCompareSound(frame.array[frame.comparing[0]], Math.max(...frame.array));
        }
        if (frame.swapping && frame.swapping.length > 0) {
          playSwapSound(frame.array[frame.swapping[0]], Math.max(...frame.array));
        }
      }

      // Wait before next frame
      await new Promise((resolve) => {
        timeoutRef.current = setTimeout(resolve, getDelay());
      });
    }

    // Completion
    if (sortingRef.current) {
      if (soundEnabled) playCompleteSound();
      setIsSorted(true);
    }

    setIsSorting(false);
    sortingRef.current = false;
  }, [array, selectedAlgorithm, soundEnabled, getDelay]);

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch {
      console.error("Failed to log out");
    }
  };

  const algorithmInfo = ALGORITHMS[selectedAlgorithm]?.info;

  return (
    <div className={`dashboard ${darkMode ? "dark" : "light"}`}>
      {/* Top Navigation Bar */}
      <header className="dashboard-header">
        <div className="header-brand">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="14" width="4" height="7" rx="1" />
            <rect x="10" y="8" width="4" height="13" rx="1" />
            <rect x="17" y="3" width="4" height="18" rx="1" />
          </svg>
          <h1>Sorting Visualizer</h1>
        </div>

        <div className="header-actions">
          {/* Sound toggle */}
          <button
            className="icon-btn"
            onClick={() => setSoundEnabled(!soundEnabled)}
            title={soundEnabled ? "Mute sounds" : "Enable sounds"}
          >
            {soundEnabled ? (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            )}
          </button>

          {/* Dark mode toggle */}
          <button
            className="icon-btn"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Light mode" : "Dark mode"}
          >
            {darkMode ? (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* User info & logout */}
          {currentUser && (
            <div className="user-info">
              <div className="user-avatar">
                {(currentUser.displayName || currentUser.email || "U")[0].toUpperCase()}
              </div>
              <span className="user-name">{currentUser.displayName || currentUser.email}</span>
            </div>
          )}
          <button className="btn-logout" onClick={handleLogout} title="Logout">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="dashboard-layout">
          {/* Left: Control Panel */}
          <aside className="dashboard-sidebar">
            <ControlPanel
              onGenerate={handleGenerate}
              onUseCustomArray={handleUseCustomArray}
              onReset={handleReset}
              onStartSort={handleStartSort}
              onSpeedChange={setSpeed}
              onAlgorithmChange={setSelectedAlgorithm}
              selectedAlgorithm={selectedAlgorithm}
              speed={speed}
              isSorting={isSorting}
              comparisons={comparisons}
              swapCount={swapCount}
              isSorted={isSorted}
            />
          </aside>

          {/* Right: Visualizer */}
          <section className="dashboard-content">
            <Visualizer
              array={array}
              comparing={comparing}
              swapping={swapping}
              sorted={sorted}
              algorithmInfo={algorithmInfo}
            />
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
