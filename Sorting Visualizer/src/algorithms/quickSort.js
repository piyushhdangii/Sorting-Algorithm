export const quickSortInfo = {
  name: "Quick Sort",
  timeComplexity: {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n²)",
  },
  spaceComplexity: "O(log n)",
  description:
    "Quick Sort selects a 'pivot' element and partitions the array so that elements less than the pivot come before it, and elements greater come after. It then recursively sorts the sub-arrays.",
};

/**
 * Generates animation frames for Quick Sort
 * @param {number[]} arr - The array to sort
 * @returns {object[]} Array of animation frames
 */
export const quickSort = (arr) => {
  const frames = [];
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted = new Set();

  /**
   * Partition the array around a pivot (last element)
   * @param {number} low - Start index
   * @param {number} high - End index (pivot)
   * @returns {number} The final position of the pivot
   */
  const partition = (low, high) => {
    const pivot = array[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      comparisons++;

      // Frame: comparing element with pivot
      frames.push({
        array: [...array],
        comparing: [j, high],
        swapping: [],
        sorted: [...sorted],
        comparisons,
        swaps,
      });

      if (array[j] < pivot) {
        i++;

        if (i !== j) {
          [array[i], array[j]] = [array[j], array[i]];
          swaps++;

          // Frame: swapping elements
          frames.push({
            array: [...array],
            comparing: [],
            swapping: [i, j],
            sorted: [...sorted],
            comparisons,
            swaps,
          });
        }
      }
    }

    // Place pivot in correct position
    if (i + 1 !== high) {
      [array[i + 1], array[high]] = [array[high], array[i + 1]];
      swaps++;

      // Frame: placing pivot
      frames.push({
        array: [...array],
        comparing: [],
        swapping: [i + 1, high],
        sorted: [...sorted],
        comparisons,
        swaps,
      });
    }

    // Mark pivot position as sorted
    sorted.add(i + 1);

    return i + 1;
  };

  /**
   * Recursive quick sort implementation
   * @param {number} low - Start index
   * @param {number} high - End index
   */
  const quickSortRecursive = (low, high) => {
    if (low < high) {
      const pivotIdx = partition(low, high);
      quickSortRecursive(low, pivotIdx - 1);
      quickSortRecursive(pivotIdx + 1, high);
    } else if (low === high) {
      sorted.add(low);
    }
  };

  quickSortRecursive(0, n - 1);

  // Mark all as sorted
  for (let i = 0; i < n; i++) {
    sorted.add(i);
  }

  frames.push({
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: [...sorted],
    comparisons,
    swaps,
  });

  return frames;
};
