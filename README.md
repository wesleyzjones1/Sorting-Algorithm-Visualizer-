# Sorting Algorithm Visualizer

> An interactive, browser-based tool for visualizing and comparing classic sorting algorithms in real time.

Generate a randomized array, select a sorting algorithm, and watch it sort step-by-step — with live statistics tracking comparisons and swaps. Built with vanilla JavaScript for lightweight, zero-dependency performance.

---

## Live Demo
https://wesleyzjones1.github.io/Sorting-Algorithm-Visualizer-/

---

## Screenshots

| Bubble Sort | Merge Sort | Quick Sort |
|---|---|---|
| ![Bubble Sort V2](images/V2/SortingBubble..png) | ![Merge Sort V2](images/V2/MergeSort.png) | ![Quick Sort V2](images/V2/QuiclSort.png) |

| Selection Sort | Insertion Sort | Unsorted Array |
|---|---|---|
| ![Selection Sort V2](images/V2/SelectionSort.png) | ![Insertion Sort V2](images/V2/InsertionSort.png) | ![Unsorted Array V2](images/V2/UnsortedArrayLight.png) |

---

## Legacy Version

| V1 Interface |
|---|
| ![V1 Bubble Sort](images/V1/BubbleSort.png) |

---

## Features

- **5 algorithms** — each with real-time step-by-step visualization
- **Adjustable array size** — from small to large datasets
- **Speed control** — from slow step-through to instant completion
- **Live statistics** — comparison count, swap count, and elapsed time update as the algorithm runs
- **Array generation** — instantly create new randomized arrays
- **Color-coded visualization** — bars change color to highlight comparisons and swaps
- **Responsive design** — grid resizes to fit your browser window
- **Dark theme** interface for comfortable viewing

---

## Algorithms

| Algorithm | Time (Best) | Time (Average) | Time (Worst) | Space | Stable |
|---|---|---|---|---|---|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | ✅ |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | ✅ |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | ❌ |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Language | Vanilla JavaScript |
| Styling | CSS |
| Build Tool | None (direct browser execution) |
| Architecture | Modular script organization |

---

## Project Structure

```
Sorting-Algorithm-Visualizer/
├── index.html              # Main entry point
├── styles.css              # Application styling
├── scripts/
│   ├── sortingMain.js      # Core application logic
│   ├── bubbleSort.js       # Bubble sort implementation
│   ├── insertionSort.js    # Insertion sort implementation
│   ├── selectionSort.js    # Selection sort implementation
│   ├── quickSort.js        # Quick sort implementation
│   └── mergeSort.js        # Merge sort implementation
├── images/
│   ├── V1/                 # Legacy version screenshots
│   └── V2/                 # Current version screenshots
├── docs/                   # Documentation files
└── README.md
```

---

## Getting Started

**Simply open the application:**

1. Clone or download the repository
2. Open `index.html` in your web browser
3. Start visualizing sorting algorithms

### How to Use

1. **Adjust Array Size** — Use the size slider to change the number of bars (5-500)
2. **Control Speed** — Use the speed slider to adjust animation speed
3. **Generate New Array** — Click the "Generate" button to create a new random array
4. **Select Algorithm** — Choose from Bubble Sort, Insertion Sort, Selection Sort, Quick Sort, or Merge Sort
5. **Start Sort** — Click the algorithm button to begin visualization
6. **Watch Statistics** — Monitor comparisons, swaps, and time in real-time

---

## Educational Value

This visualizer helps students and developers understand:
- How different sorting algorithms approach the same problem
- The impact of algorithm choice on performance
- The relationship between time complexity and actual execution
- Why some algorithms are preferred in different scenarios

Ideal for computer science courses, interview preparation, and algorithm learning.

