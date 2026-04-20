export const insertionSortInfo = {
  name: "Insertion Sort",
  timeComplexity: {
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
  },
  spaceComplexity: "O(1)",
  description:
    "Insertion Sort builds the final sorted array one item at a time. It picks each element and inserts it into its correct position among the previously sorted elements.",
};

/**
 * Generates animation frames for Insertion Sort
 * @param {number[]} arr - The array to sort
 * @returns {object[]} Array of animation frames
 */
export const insertionSort = (arr) => {
  const frames = [];
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted = new Set([0]); // First element is already "sorted"

  for (let i = 1; i < n; i++) {
    let j = i;

    while (j > 0) {
      comparisons++;

      // Frame: comparing elements
      frames.push({
        array: [...array],
        comparing: [j - 1, j],
        swapping: [],
        sorted: [...sorted],
        comparisons,
        swaps,
      });

      if (array[j - 1] > array[j]) {
        // Swap elements
        [array[j - 1], array[j]] = [array[j], array[j - 1]];
        swaps++;

        // Frame: swapping elements
        frames.push({
          array: [...array],
          comparing: [],
          swapping: [j - 1, j],
          sorted: [...sorted],
          comparisons,
          swaps,
        });

        j--;
      } else {
        break;
      }
    }

    // Mark current index as part of sorted portion
    sorted.add(i);
  }

  // Final sorted set includes all indices
  const allSorted = Array.from({ length: n }, (_, i) => i);

  frames.push({
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: allSorted,
    comparisons,
    swaps,
  });

  return frames;
};
