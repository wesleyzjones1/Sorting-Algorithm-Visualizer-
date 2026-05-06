// Selection sort works by repeatedly finding the minimum element from the 
//unsorted part of the array and placing it at the beginning
async function selection() {

    let compareCount = 0; 
    let swapCount = 0; 

    // Select all elements with class 'bar'
    const ele = document.querySelectorAll(".bar");

    // Iterate through the array elements
    for (let i = 0; i < ele.length; i++) {
        let min_index = i; // Set the current element as the minimum
        ele[i].style.background = getBarColor('--bar-secondary'); // Change the background color of the current element to blue

        // Iterate through the unsorted elements
        for (let j = i + 1; j < ele.length; j++) {
            ele[j].style.background = getBarColor('--bar-compare'); // Change the background color of the compared element to red

            compareCount++;
            updatecompareCount(compareCount); // Increment and update the comparison count


            await waitfor(delay);

            // Compare the heights of the elements
            if (parseInt(ele[j].style.height) < parseInt(ele[min_index].style.height)) {
                if (min_index !== i) {
                    window.restoreBarColor(ele[min_index]);
                }
                min_index = j; // Update the minimum index to the current smaller element
                
                
           
            } else {
                window.restoreBarColor(ele[j]);
            }
        }


        await waitfor(delay);

        // Swap the minimum element with the first unsorted element
        swap(ele[min_index], ele[i]);
        
        swapCount++;
        updateSwapCount(swapCount); 

        // Keep only the latest finalized element green.
        window.restoreBarColor(ele[min_index]);
        window.markLatestSortedBar(ele[i]);
    }
}

const selectionSortbtn = document.querySelector(".selectionSort");
selectionSortbtn.addEventListener('click', async function(){
    resetArray();
    disableButtons();
    disableSlider();
    await selection();
    enableButtons();
    enableSlider();
});