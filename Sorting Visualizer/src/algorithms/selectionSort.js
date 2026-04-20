export const selectionSortInfo = {
  name: "Selection Sort",
  timeComplexity: {
    best: "O(n²)",
    average: "O(n²)",
    worst: "O(n²)",
  },
  spaceComplexity: "O(1)",
  description:
    "Selection Sort divides the input into a sorted and unsorted region. It repeatedly selects the smallest element from the unsorted region and moves it to the end of the sorted region.",
};

/**
 * Generates animation frames for Selection Sort
 * @param {number[]} arr - The array to sort
 * @returns {object[]} Array of animation frames
 */
export const selectionSort = (arr) => {
  const frames = [];
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted = new Set();

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    for (let j = i + 1; j < n; j++) {
      comparisons++;

      // Frame: comparing current element with minimum
      frames.push({
        array: [...array],
        comparing: [minIdx, j],
        swapping: [],
        sorted: [...sorted],
        comparisons,
        swaps,
      });

      if (array[j] < array[minIdx]) {
        minIdx = j;
      }
    }

    // Swap minimum element with first unsorted element
    if (minIdx !== i) {
      [array[i], array[minIdx]] = [array[minIdx], array[i]];
      swaps++;

      // Frame: swapping elements
      frames.push({
        array: [...array],
        comparing: [],
        swapping: [i, minIdx],
        sorted: [...sorted],
        comparisons,
        swaps,
      });
    }

    // Mark the position as sorted
    sorted.add(i);
  }

  // Mark last element as sorted
  sorted.add(n - 1);

  // Final frame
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
