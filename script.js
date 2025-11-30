document.addEventListener('DOMContentLoaded', () => {
    // Element selection
    const gridContainer = document.getElementById('grid-container');
    const changeGridBtn = document.getElementById('change-grid');
    const clearGridBtn = document.getElementById('clear-grid');
    const penColorInput = document.getElementById('pen-color');

    // Initial variables

    let gridSize = 16;
    let penColor = '#333333';

    // Create the initial grid
    createGrid(gridSize);

    // Event listener for changing grid size
    changeGridBtn.addEventListener('click', () => {
        let newSize = prompt('Enter the number of squares per side (max: 100):', gridSize);

        // Validate input
        newSize = parseInt(newSize);
        if (isNaN(newSize) || newSize <= 0 || newSize > 100) {
            alert('Please enter a valid number between 1 and 100.');
            return;
        }

        gridSize = newSize;
        createGrid(gridSize);
    });

    // Event listener for clearing the grid which is to recreate a blank grid
    clearGridBtn.addEventListener('click', () => {
        createGrid(gridSize);
    });

    // Event listener for pen color change
    penColorInput.addEventListener('input', () => {
        penColor = penColorInput.value;
    });

    // Function to create the grid
    function createGrid(size) {
        // Clear the existing grid
        gridContainer.innerHTML = '';

        // Calculate square size to fit in container
        const containerSize = 600; // Fixed container size
        const squareSize = containerSize / size;

        // Set container dimensions
        gridContainer.style.width = `${containerSize}px`;
        gridContainer.style.height = `${containerSize}px`;

        // Create grid squares
        for (let i = 0; i < size * size; i++) {
            const square = document.createElement('div');
            square.classList.add('grid-square');
            square.style.width = `${squareSize}px`;
            square.style.height = `${squareSize}px`;

            // Add hover effect
            square.addEventListener('mouseover', () => {
                square.style.backgroundColor = penColor;
            });

            gridContainer.appendChild(square);
        }
    }
});