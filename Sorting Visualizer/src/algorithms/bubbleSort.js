export const bubbleSortInfo = {
  name: "Bubble Sort",
  timeComplexity: {
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
  },
  spaceComplexity: "O(1)",
  description:
    "Bubble Sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.",
};

/**
 * Generates animation frames for Bubble Sort
 * Each frame contains: the array state, indices being compared/swapped, and stats
 * @param {number[]} arr - The array to sort
 * @returns {object[]} Array of animation frames
 */
export const bubbleSort = (arr) => {
  const frames = [];
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted = new Set();

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;

    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;

      // Frame: comparing two elements
      frames.push({
        array: [...array],
        comparing: [j, j + 1],
        swapping: [],
        sorted: [...sorted],
        comparisons,
        swaps,
      });

      if (array[j] > array[j + 1]) {
        // Swap elements
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        swaps++;
        swapped = true;

        // Frame: swapping two elements
        frames.push({
          array: [...array],
          comparing: [],
          swapping: [j, j + 1],
          sorted: [...sorted],
          comparisons,
          swaps,
        });
      }
    }

    // Mark the last unsorted element as sorted
    sorted.add(n - 1 - i);

    // If no swaps occurred, array is already sorted
    if (!swapped) {
      for (let k = 0; k < n - i - 1; k++) {
        sorted.add(k);
      }
      break;
    }
  }

  // Mark all elements as sorted
  for (let i = 0; i < n; i++) {
    sorted.add(i);
  }

  // Final frame: everything sorted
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
