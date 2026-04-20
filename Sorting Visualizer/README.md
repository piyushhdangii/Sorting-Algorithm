# 📊 Sorting Algorithm Visualizer

A beautiful, interactive, and high-performance sorting algorithm visualizer built with **React.js** and **Firebase**.

![Sorting Visualizer](https://sortingalgo-visualizer.vercel.app)

## 🚀 Features

-   **🔐 Secure Authentication**: Firebase Email/Password login and signup.
-   **🎛️ Robust Control Panel**:
    -   Generate random arrays or input custom values.
    -   Switch between algorithms in real-time.
    -   Adjust sorting speed from slow to fast.
    -   Real-time tracking of **Comparisons** and **Swaps**.
-   **📊 Visual Excellence**:
    -   Color-coded bars (Yellow: Comparing, Red: Swapping, Green: Sorted).
    -   Smooth step-by-step animations.
    -   Responsive design for laptop and mobile.
-   **🧠 Multiple Algorithms**:
    -   Bubble Sort
    -   Insertion Sort
    -   Selection Sort
    -   Merge Sort
    -   Quick Sort
-   **🌓 Dark/Light Mode**: Toggle between sleek dark mode and clean light mode.
-   **🔊 Sound Effects**: Audible feedback for swap and comparison operations.

## 🛠️ Tech Stack

-   **Frontend**: React (Hooks, Context API)
-   **Styling**: Vanilla CSS (Custom Glassmorphism & Modern UI)
-   **Backend**: Firebase (Authentication)
-   **State Management**: React Context
-   **Build Tool**: Vite

## 📥 Installation

1.  **Clone the repository**:
    ```bash
    git clone [https://github.com/piyushhdangii/Sorting-Algorithm.git]
    cd "Sorting Visualizer"
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Firebase Setup**:
    -   Create a project in [Firebase Console](https://console.firebase.google.com/).
    -   Enable **Email/Password** authentication in the Auth section.
    -   Enable **Cloud Firestore** in the Firestore Database section (Start in **test mode** or set appropriate rules).
    -   Copy your config into `src/firebase/config.js`.

4.  **Run the app**:
    ```bash
    npm run dev
    ```

## 🧠 Algorithm Complexity

| Algorithm | Best Time | Average Time | Worst Time | Space |
| :--- | :--- | :--- | :--- | :--- |
| **Bubble Sort** | O(n) | O(n²) | O(n²) | O(1) |
| **Insertion Sort** | O(n) | O(n²) | O(n²) | O(1) |
| **Selection Sort** | O(n²) | O(n²) | O(n²) | O(1) |
| **Merge Sort** | O(n log n) | O(n log n) | O(n log n) | O(n) |
| **Quick Sort** | O(n log n) | O(n log n) | O(n²) | O(log n) |

## 🧩 Folder Structure

```text
src/
├── algorithms/     # Sorting logic & animation frame generation
├── components/     # UI Components (Auth, Dashboard, Visualizer)
├── context/        # Global state (AuthContext)
├── firebase/       # Firebase configuration
├── utils/          # Audio & helper utilities
└── App.jsx         # Routing & Main Layout
```

## 📜 License

MIT License - feel free to use and modify for your own projects!

## Video Link :
[Drive Video](https://drive.google.com/file/d/1QHJlx5Pysikpgymq5AxD51ZmsHt-r-OD/view?usp=drive_link)
