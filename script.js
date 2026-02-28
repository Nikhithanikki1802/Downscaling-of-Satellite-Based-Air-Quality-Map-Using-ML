// Function to handle file input and display the image
function loadImage() {
    const fileInput = document.getElementById("fileInput");
    const file = fileInput.files[0];
    const imageBox = document.getElementById("inputImageBox");

    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const imageUrl = event.target.result;
            imageBox.innerHTML = `<img src="${imageUrl}" alt="Uploaded Air Pollution Image"/>`;
            processImage(file); // Simulate air pollution analysis after the image is loaded
        };
        reader.readAsDataURL(file);
    }
}

// Function to simulate air pollution analysis
function processImage(file) {
    // Simulate random pollution values for demonstration
    const waterPollution = Math.floor(Math.random() * 30) + 10; // Random value for water pollution (0-100%)
    const goodPollution = Math.floor(Math.random() * 40) + 10;  // Random value for good pollution (0-100%)
    const badPollution = Math.floor(Math.random() * 40) + 40;   // Random value for bad pollution (0-100%)
    const futurePollution = Math.floor(Math.random() * 30) + 20; // Random value for future pollution (0-100%)

    // Display the simulated results in the output section
    displayResults(waterPollution, goodPollution, badPollution, futurePollution);

    // Simulate the processed image (displaying the uploaded image again as the pollution map)
    displayPollutionMap(file);
}

// Function to update the output section with the pollution analysis results
function displayResults(water, good, bad, future) {
    const resultBox = document.getElementById("outputResults");
    resultBox.innerHTML = `
        <p><strong>Water Air Pollution: </strong>${water}%</p>
        <p><strong>Good Air Pollution: </strong>${good}%</p>
        <p><strong>Bad Air Pollution: </strong>${bad}%</p>
        <p><strong>Future Air Pollution Prediction: </strong>${future}%</p>
    `;
}

// Function to display the processed air pollution map below the results
function displayPollutionMap(file) {
    const resultBox = document.getElementById("imageResultBox");
    const image = URL.createObjectURL(file);  // Create URL for the image
    resultBox.innerHTML = `<img src="${image}" alt="Pollution Map Result" style="width: 100%; height: auto;"/>`;
}
