export const mergeSortInfo = {
  name: "Merge Sort",
  timeComplexity: {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
  },
  spaceComplexity: "O(n)",
  description:
    "Merge Sort is a divide-and-conquer algorithm that divides the array into halves, recursively sorts them, and then merges the sorted halves. It guarantees O(n log n) performance.",
};

/**
 * Generates animation frames for Merge Sort
 * @param {number[]} arr - The array to sort
 * @returns {object[]} Array of animation frames
 */
export const mergeSort = (arr) => {
  const frames = [];
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted = new Set();

  /**
   * Merge two sorted subarrays within the main array
   * @param {number} left - Start index
   * @param {number} mid - Middle index
   * @param {number} right - End index
   */
  const merge = (left, mid, right) => {
    const leftArr = array.slice(left, mid + 1);
    const rightArr = array.slice(mid + 1, right + 1);

    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftArr.length && j < rightArr.length) {
      comparisons++;

      // Frame: comparing elements from left and right subarrays
      frames.push({
        array: [...array],
        comparing: [left + i, mid + 1 + j],
        swapping: [],
        sorted: [...sorted],
        comparisons,
        swaps,
      });

      if (leftArr[i] <= rightArr[j]) {
        array[k] = leftArr[i];
        i++;
      } else {
        array[k] = rightArr[j];
        j++;
        swaps++;
      }

      // Frame: placing element
      frames.push({
        array: [...array],
        comparing: [],
        swapping: [k],
        sorted: [...sorted],
        comparisons,
        swaps,
      });

      k++;
    }

    // Copy remaining elements from left subarray
    while (i < leftArr.length) {
      array[k] = leftArr[i];
      frames.push({
        array: [...array],
        comparing: [],
        swapping: [k],
        sorted: [...sorted],
        comparisons,
        swaps,
      });
      i++;
      k++;
    }

    // Copy remaining elements from right subarray
    while (j < rightArr.length) {
      array[k] = rightArr[j];
      frames.push({
        array: [...array],
        comparing: [],
        swapping: [k],
        sorted: [...sorted],
        comparisons,
        swaps,
      });
      j++;
      k++;
    }
  };

  /**
   * Recursive merge sort implementation
   * @param {number} left - Start index
   * @param {number} right - End index
   */
  const mergeSortRecursive = (left, right) => {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      mergeSortRecursive(left, mid);
      mergeSortRecursive(mid + 1, right);
      merge(left, mid, right);
    }
  };

  mergeSortRecursive(0, n - 1);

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
