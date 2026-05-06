/* Insertion sort iterates through the input elements and, for each element, 
finds the correct position to insert it into the already sorted part of the list. 
This process continues until the entire list is sorted. */

async function insertion() {
    let compareCount = 0; // Initialize comparison and swap
    let swapCount = 0; 
    const ele = document.querySelectorAll(".bar");

    for (let i = 1; i < ele.length; i++) {
        let j = i - 1;
        let key = ele[i].style.height;
        ele[i].style.background = getBarColor('--bar-compare'); // Color the current element as red
        await waitfor(delay);

        while (j >= 0 && parseInt(ele[j].style.height) > parseInt(key)) {
            ele[j].style.background = getBarColor('--bar-compare'); // Color the element as red
            // Swap the elements
            swap(ele[j], ele[j + 1]);

            swapCount++;
            updateSwapCount(swapCount); // Count each left shift as a swap

            j--;

            compareCount++;
            updatecompareCount(compareCount); // Count each successful comparison

            await waitfor(delay);
            for (let k = i; k >= 0; k--) {
                window.restoreBarColor(ele[k]);
            }
        }

        // Count the final comparison that terminated the while loop (height was not greater)
        if (j >= 0) {
            compareCount++;
            updatecompareCount(compareCount);
        }

        ele[j + 1].style.height = key; // Set the current key in its place
        window.restoreBarColor(ele[i]);

    }

    // Move the green marker to the newest finalized element.
    for (let x = ele.length - 1; x >= 0; x--) {
        window.markLatestSortedBar(ele[x]);
        await waitfor(delay);
    }
}

const inSortbtn = document.querySelector(".insertionSort");
inSortbtn.addEventListener('click', async function(){
    resetArray();
    disableButtons();
    disableSlider();
    await insertion();
    enableButtons();
    enableSlider();
})

