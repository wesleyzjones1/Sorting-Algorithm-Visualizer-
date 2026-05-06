// Read a CSS variable color from the current theme
function getBarColor(varName) {
    return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
}

// swap elements
function swap(el1, el2) {
    let temp = el1.style.height;
    el1.style.height = el2.style.height;
    el2.style.height = temp;
}

// Global variable to store the original array
let originalArray = [];

// Turn off buttons
function disableButtons() {
    document.querySelector(".bubbleSort").disabled = true;
    document.querySelector(".insertionSort").disabled = true;
    document.querySelector(".mergeSort").disabled = true;
    document.querySelector(".quickSort").disabled = true;
    document.querySelector(".selectionSort").disabled = true;
    document.querySelector(".newArray").disabled = true;
}

// Turn on buttons
function enableButtons() {
    document.querySelector(".bubbleSort").disabled = false;
    document.querySelector(".insertionSort").disabled = false;
    document.querySelector(".mergeSort").disabled = false;
    document.querySelector(".quickSort").disabled = false;
    document.querySelector(".selectionSort").disabled = false;
    document.querySelector(".newArray").disabled = false;
}

// Turn off slider
function disableSlider() {
    document.querySelector("#arr_size").disabled = true;
}

// Turn on slider
function enableSlider() {
    document.querySelector("#arr_size").disabled = false;
}

// Animate elements
function waitfor(milisec) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve('')
        }, milisec);
    })
}

// Selecting size slider
let arraySize = document.querySelector('#arr_size');

// Event listener to update the bars on the UI
arraySize.addEventListener('input', function () {
    createNewArray(parseInt(arraySize.value));
});

// declare delay
let delay = 1;

// Selecting speed slider
let delayElement = document.querySelector('#speed_input');

function updateDelayFromSlider() {
    const sliderValue = parseInt(delayElement.value, 10) || 1;
    delay = Math.max(1, 280 - Math.floor(sliderValue * 0.5));
}

// Event listener to update the delay
delayElement.addEventListener('input', function () {
    updateDelayFromSlider();
});

updateDelayFromSlider();

let array = [];

const algorithmDescriptions = {
    bubble: {
        title: 'Current Algorithm: Bubble Sort',
        description: 'Bubble Sort compares neighboring bars and swaps them whenever they are in the wrong order. It repeats this process until larger values bubble to the end and the full list is sorted.'
    },
    insertion: {
        title: 'Current Algorithm: Insertion Sort',
        description: 'Insertion Sort builds a sorted section from left to right by taking one value at a time and inserting it into the correct position among the values that are already sorted.'
    },
    selection: {
        title: 'Current Algorithm: Selection Sort',
        description: 'Selection Sort scans the unsorted part of the array to find the smallest value, then places it at the next position in the sorted part. It repeats until all values are placed.'
    },
    quick: {
        title: 'Current Algorithm: Quick Sort',
        description: 'Quick Sort picks a pivot value, places smaller values to one side and larger values to the other, then recursively sorts each side. This divide-and-conquer strategy is usually very fast.'
    },
    merge: {
        title: 'Current Algorithm: Merge Sort',
        description: 'Merge Sort splits the array into smaller halves until each piece is tiny, then merges pieces back together in sorted order. It guarantees a consistent performance pattern.'
    }
};

window.setCurrentAlgorithm = function (algorithmKey) {
    const config = algorithmDescriptions[algorithmKey];
    if (!config) {
        return;
    }

    const titleElement = document.getElementById('algorithmTitle');
    const descriptionElement = document.getElementById('algorithmDescription');
    if (!titleElement || !descriptionElement) {
        return;
    }

    titleElement.textContent = config.title;
    descriptionElement.textContent = config.description;
};

[
    { selector: '.bubbleSort', key: 'bubble' },
    { selector: '.insertionSort', key: 'insertion' },
    { selector: '.selectionSort', key: 'selection' },
    { selector: '.quickSort', key: 'quick' },
    { selector: '.mergeSort', key: 'merge' }
].forEach(function (algorithm) {
    const button = document.querySelector(algorithm.selector);
    if (!button) {
        return;
    }

    button.addEventListener('click', function () {
        window.setCurrentAlgorithm(algorithm.key);
    });
});

createNewArray();

function getBarGradientColor(value, minValue, maxValue) {
    const range = Math.max(1, maxValue - minValue);
    const ratio = (value - minValue) / range;
    const theme = document.documentElement.getAttribute('data-theme');
    const minLightness = theme === 'light' ? 44 : 30;
    const maxLightness = theme === 'light' ? 72 : 78;
    const lightness = minLightness + ratio * (maxLightness - minLightness);
    return `hsl(214, 78%, ${lightness.toFixed(1)}%)`;
}

let latestSortedBar = null;

window.restoreBarColor = function (bar) {
    if (!bar) {
        return;
    }

    if (bar.dataset.sortedProgressActive === '1') {
        bar.style.background = getBarColor('--bar-sorted');
        return;
    }

    const bars = document.querySelectorAll('.bar');
    if (!bars.length) {
        return;
    }

    let minHeight = Infinity;
    let maxHeight = -Infinity;
    for (let i = 0; i < bars.length; i++) {
        const h = parseInt(bars[i].style.height, 10) || 0;
        minHeight = Math.min(minHeight, h);
        maxHeight = Math.max(maxHeight, h);
    }

    const value = parseInt(bar.style.height, 10) || 0;
    bar.style.background = getBarGradientColor(value, minHeight, maxHeight);
};

window.markLatestSortedBar = function (bar) {
    if (!bar) {
        return;
    }

    if (latestSortedBar && latestSortedBar !== bar) {
        delete latestSortedBar.dataset.sortedProgressActive;
        window.restoreBarColor(latestSortedBar);
    }

    latestSortedBar = bar;
    bar.dataset.sortedProgressActive = '1';
    bar.style.background = getBarColor('--bar-sorted');
};

window.clearLatestSortedBar = function () {
    if (!latestSortedBar) {
        return;
    }

    const bar = latestSortedBar;
    latestSortedBar = null;
    delete bar.dataset.sortedProgressActive;
    window.restoreBarColor(bar);
};

// To create new array input size of array
function createNewArray(arraySize = 60) {
    if (typeof window.clearLatestSortedBar === 'function') {
        window.clearLatestSortedBar();
    }

    //  delete old bars
    deleteChild();

    // add numbers to the array
    array = [];
    originalArray = [];
    for (let i = 0; i < arraySize; i++) {
        let value = Math.floor(Math.random() * 300) + 5;
        array.push(value);
        originalArray.push(value);
    }

    // select the #bars element
    const bars = document.querySelector("#bars");

    // create multiple elements using a loop
    for (let i = 0; i < arraySize; i++) {
        const bar = document.createElement("div");
        bar.style.height = `${array[i] * 2}px`;
        bar.classList.add('bar');
        bar.classList.add('flex-item');
        bar.classList.add(`barNo${i}`);
        bars.appendChild(bar);
    }

    updateBars("");
}

// Delete old bars
function deleteChild() {
    const bar = document.querySelector("#bars");
    bar.innerHTML = '';
}

// Selecting array button
const newArray = document.querySelector(".newArray");
newArray.addEventListener("click", function () {
    enableButtons();
    enableSlider();
    createNewArray(arraySize.value);
});

// Function to reset the array to its original state
function resetArray() {
    if (typeof window.clearLatestSortedBar === 'function') {
        window.clearLatestSortedBar();
    }
    array = [...originalArray];
    updateBars("");
    document.getElementById("compareCount").textContent = "0";
    document.getElementById("swapCount").textContent = "0";
}

// Function to update the bars on the UI with the current array and color
function updateBars(color) {
    const bars = document.querySelectorAll('.bar');
    const minValue = Math.min(...array);
    const maxValue = Math.max(...array);

    for (let i = 0; i < array.length; i++) {
        bars[i].style.height = `${array[i] * 2}px`;
        if (color) {
            bars[i].style.background = color;
        } else {
            bars[i].style.background = getBarGradientColor(array[i], minValue, maxValue);
        }
    }
}

window.refreshBarGradient = function () {
    updateBars("");
};

// Mini header animation: sort -> randomize -> repeat.
function initMiniSort() {
    const host = document.getElementById("miniSort");
    if (!host) {
        return;
    }

    const barCount = 50;
    const maxHeight = 10;
    const values = [];
    const bars = [];
    let activeSortedIndex = -1;

    for (let i = 0; i < barCount; i++) {
        values.push(Math.floor(Math.random() * maxHeight) + 1);
        const bar = document.createElement("div");
        bar.className = "mini-sort-bar";
        host.appendChild(bar);
        bars.push(bar);
    }

    function draw() {
        for (let i = 0; i < barCount; i++) {
            const v = values[i];
            bars[i].style.height = `${v}px`;
            bars[i].style.background = i === activeSortedIndex ? getBarColor('--bar-sorted') : "";
        }
    }

    let phase = "sort";
    let i = 0;
    let j = 0;
    let randomTicks = 0;

    draw();

    setInterval(function () {
        if (phase === "sort") {
            if (values[j] > values[j + 1]) {
                const tmp = values[j];
                values[j] = values[j + 1];
                values[j + 1] = tmp;
            }

            j++;
            if (j >= barCount - i - 1) {
                const finalizedIndex = barCount - i - 1;
                activeSortedIndex = finalizedIndex;
                j = 0;
                i++;
            }

            if (i >= barCount - 1) {
                activeSortedIndex = 0;
                phase = "randomize";
                randomTicks = barCount * 2;
            }
        } else {
            const idx = Math.floor(Math.random() * barCount);
            values[idx] = Math.floor(Math.random() * maxHeight) + 1;
            randomTicks--;
            if (randomTicks <= 0) {
                phase = "sort";
                i = 0;
                j = 0;
            }
        }

        draw();
    }, 35);
}

initMiniSort();

//update the number of comparisons
async function updatecompareCount(count) {
    compareCount = count;
    const compareCountElement = document.getElementById("compareCount");
    compareCountElement.textContent = compareCount;
}

//update the number of swaps
async function updateSwapCount(count) {
    swapCount = count;
    const swapCountElement = document.getElementById("swapCount");
    swapCountElement.textContent = swapCount;
}