// --- PARAMETERS ---
const p = 0.5;      // Underlying probability (p)
const N = 500;      // Total trials (n) per trajectory
const M = 50;       // Number of trajectories (m)
const CHART_WIDTH = 800;
const CHART_HEIGHT = 400;
const HISTO_WIDTH = 200;
const HISTO_HEIGHT = 400;

// Get canvases and contexts
const mainCtx = document.getElementById('mainChart').getContext('2d');
const histoCtx = document.getElementById('histogram').getContext('2d');

/**
 * Executes one single trajectory (series of N trials).
 * @returns {Array<Object>} The trajectory data points.
 */
function runTrajectory() {
    let successes = 0;
    const trajectoryData = [];

    for (let n = 1; n <= N; n++) {
        // Bernoulli trial: check if random value < p
        if (Math.random() < p) {
            successes++;
        }
        // Calculate relative frequency f(n)
        const f_n = successes / n;
        trajectoryData.push({ n: n, f_n: f_n });
    }
    return trajectoryData;
}

/**
 * Draws all trajectories on the main chart.
 * @param {Array<Array<Object>>} allTrajectories - Array of trajectory data.
 */
function drawMainChart(allTrajectories) {
    mainCtx.clearRect(0, 0, CHART_WIDTH, CHART_HEIGHT);
    
    // Draw horizontal line at theoretical probability p
    const y_p = CHART_HEIGHT * (1 - p);
    mainCtx.strokeStyle = 'red';
    mainCtx.lineWidth = 2;
    mainCtx.beginPath();
    mainCtx.moveTo(0, y_p);
    mainCtx.lineTo(CHART_WIDTH, y_p);
    mainCtx.stroke();
    
    // Label for p
    mainCtx.fillStyle = 'red';
    mainCtx.font = '12px Arial';
    mainCtx.fillText(`p = ${p}`, CHART_WIDTH - 40, y_p - 5);


    // Draw all trajectories
    allTrajectories.forEach(trajectory => {
        // Use a light blue for all lines
        mainCtx.strokeStyle = 'rgba(0, 0, 255, 0.2)'; 
        mainCtx.lineWidth = 1;
        mainCtx.beginPath();

        trajectory.forEach((point, index) => {
            // Map N trials to CHART_WIDTH (x)
            const x = (point.n / N) * CHART_WIDTH;
            // Map f(n) [0, 1] to CHART_HEIGHT (y, inverted)
            const y = CHART_HEIGHT * (1 - point.f_n); 

            if (index === 0) {
                mainCtx.moveTo(x, y);
            } else {
                mainCtx.lineTo(x, y);
            }
        });
        mainCtx.stroke();
    });
}

/**
 * Draws the vertical histogram of final relative frequencies.
 * @param {Array<number>} finalFrequencies - Array of f(N) values from all M trajectories.
 */
function drawHistogram(finalFrequencies) {
    histoCtx.clearRect(0, 0, HISTO_WIDTH, HISTO_HEIGHT);
    histoCtx.fillStyle = 'blue';

    // --- Histogram Parameters ---
    const NUM_BINS = 20; 
    const minVal = 0;
    const maxVal = 1; 
    const binSize = (maxVal - minVal) / NUM_BINS;

    // Initialize bins
    const bins = new Array(NUM_BINS).fill(0);
    
    // Populate bins
    finalFrequencies.forEach(freq => {
        let binIndex = Math.floor((freq - minVal) / binSize);
        // Ensure index is within bounds [0, NUM_BINS - 1]
        if (binIndex >= NUM_BINS) binIndex = NUM_BINS - 1;
        if (binIndex < 0) binIndex = 0;
        bins[binIndex]++;
    });

    // Find the max frequency for scaling the bar width (which is vertical here)
    const maxFreq = Math.max(...bins);
    const barHeight = HISTO_HEIGHT / NUM_BINS;

    // Draw bars (Vertical orientation: bars go right)
    bins.forEach((count, index) => {
        if (count === 0) return;
        
        // Bar width is proportional to frequency (count)
        const barWidth = (count / maxFreq) * HISTO_WIDTH;
        
        // Bar position (top-down)
        // Y position of the top of the bar (inverted due to canvas coordinates)
        const y = HISTO_HEIGHT - (index + 1) * barHeight; 

        histoCtx.fillStyle = `hsl(215, 70%, ${50 + (index * 1)}%)`; // Variazione di colore
        histoCtx.fillRect(0, y, barWidth, barHeight - 1); // -1 for a gap
    });
    
    // Draw line for theoretical p (validation)
    const p_index = Math.floor((p - minVal) / binSize);
    const p_y = HISTO_HEIGHT - (p_index + 0.5) * barHeight;
    histoCtx.strokeStyle = 'red';
    histoCtx.lineWidth = 2;
    histoCtx.beginPath();
    histoCtx.moveTo(0, p_y);
    histoCtx.lineTo(HISTO_WIDTH, p_y);
    histoCtx.stroke();
    
    // Label the histogram for clarity
    histoCtx.fillStyle = '#333';
    histoCtx.font = '10px Arial';
    histoCtx.fillText(`Distribution of f(N)`, 5, 10);
    histoCtx.fillText(`(N=${N}, M=${M})`, 5, 25);
}


// --- MAIN SIMULATION FUNCTION ---

function startSimulation() {
    const allTrajectories = [];
    const finalFrequencies = [];

    // Reset result text while running
    document.getElementById('average-result').innerHTML = `Average Final Frequency (f(N)): <span style="color: orange;">Running...</span>`;

    for (let m = 0; m < M; m++) {
        const trajectory = runTrajectory();
        allTrajectories.push(trajectory);
        // Collect the last point f(N) for the histogram
        finalFrequencies.push(trajectory[N - 1].f_n); 
    }
    
    drawMainChart(allTrajectories);
    drawHistogram(finalFrequencies);
    
    // Calculate and display average final frequency
    const averageF = finalFrequencies.reduce((sum, f) => sum + f, 0) / M;
    document.getElementById('average-result').innerHTML = 
        `Average Final Frequency (f(N)): <strong><span style="color: #3b82f6;">${averageF.toFixed(4)}</span></strong> (Target p: ${p})`;
}


// --- FUNCTION TO DISPLAY THE CODE ITSELF ---

function displayScriptCode() {
    // ********* INCOLONNA QUI L'INTERO CONTENUTO DEL FILE JS, INCLUSO QUESTO BLOCCO *********
    
    const scriptContent = `
// --- PARAMETERS ---
const p = 0.5;      // Underlying probability (p)
const N = 500;      // Total trials (n) per trajectory
const M = 50;       // Number of trajectories (m)
const CHART_WIDTH = 800;
const CHART_HEIGHT = 400;
const HISTO_WIDTH = 200;
const HISTO_HEIGHT = 400;

// Get canvases and contexts
const mainCtx = document.getElementById('mainChart').getContext('2d');
const histoCtx = document.getElementById('histogram').getContext('2d');

/**
 * Executes one single trajectory (series of N trials).
 * @returns {Array<Object>} The trajectory data points.
 */
function runTrajectory() {
    let successes = 0;
    const trajectoryData = [];

    for (let n = 1; n <= N; n++) {
        // Bernoulli trial: check if random value < p
        if (Math.random() < p) {
            successes++;
        }
        // Calculate relative frequency f(n)
        const f_n = successes / n;
        trajectoryData.push({ n: n, f_n: f_n });
    }
    return trajectoryData;
}

/**
 * Draws all trajectories on the main chart.
 * @param {Array<Array<Object>>} allTrajectories - Array of trajectory data.
 */
function drawMainChart(allTrajectories) {
    mainCtx.clearRect(0, 0, CHART_WIDTH, CHART_HEIGHT);
    
    // Draw horizontal line at theoretical probability p
    const y_p = CHART_HEIGHT * (1 - p);
    mainCtx.strokeStyle = 'red';
    mainCtx.lineWidth = 2;
    mainCtx.beginPath();
    mainCtx.moveTo(0, y_p);
    mainCtx.lineTo(CHART_WIDTH, y_p);
    mainCtx.stroke();
    
    // Label for p
    mainCtx.fillStyle = 'red';
    mainCtx.font = '12px Arial';
    mainCtx.fillText(\`p = \${p}\`, CHART_WIDTH - 40, y_p - 5);


    // Draw all trajectories
    allTrajectories.forEach(trajectory => {
        // Use a light blue for all lines
        mainCtx.strokeStyle = 'rgba(0, 0, 255, 0.2)'; 
        mainCtx.lineWidth = 1;
        mainCtx.beginPath();

        trajectory.forEach((point, index) => {
            // Map N trials to CHART_WIDTH (x)
            const x = (point.n / N) * CHART_WIDTH;
            // Map f(n) [0, 1] to CHART_HEIGHT (y, inverted)
            const y = CHART_HEIGHT * (1 - point.f_n); 

            if (index === 0) {
                mainCtx.moveTo(x, y);
            } else {
                mainCtx.lineTo(x, y);
            }
        });
        mainCtx.stroke();
    });
}

/**
 * Draws the vertical histogram of final relative frequencies.
 * @param {Array<number>} finalFrequencies - Array of f(N) values from all M trajectories.
 */
function drawHistogram(finalFrequencies) {
    histoCtx.clearRect(0, 0, HISTO_WIDTH, HISTO_HEIGHT);
    histoCtx.fillStyle = 'blue';

    // --- Histogram Parameters ---
    const NUM_BINS = 20; 
    const minVal = 0;
    const maxVal = 1; 
    const binSize = (maxVal - minVal) / NUM_BINS;

    // Initialize bins
    const bins = new Array(NUM_BINS).fill(0);
    
    // Populate bins
    finalFrequencies.forEach(freq => {
        let binIndex = Math.floor((freq - minVal) / binSize);
        // Ensure index is within bounds [0, NUM_BINS - 1]
        if (binIndex >= NUM_BINS) binIndex = NUM_BINS - 1;
        if (binIndex < 0) binIndex = 0;
        bins[binIndex]++;
    });

    // Find the max frequency for scaling the bar width (which is vertical here)
    const maxFreq = Math.max(...bins);
    const barHeight = HISTO_HEIGHT / NUM_BINS;

    // Draw bars (Vertical orientation: bars go right)
    bins.forEach((count, index) => {
        if (count === 0) return;
        
        // Bar width is proportional to frequency (count)
        const barWidth = (count / maxFreq) * HISTO_WIDTH;
        
        // Bar position (top-down)
        // Y position of the top of the bar (inverted due to canvas coordinates)
        const y = HISTO_HEIGHT - (index + 1) * barHeight; 

        histoCtx.fillStyle = \`hsl(215, 70%, \${50 + (index * 1)}%)\`; // Variazione di colore
        histoCtx.fillRect(0, y, barWidth, barHeight - 1); // -1 for a gap
    });
    
    // Draw line for theoretical p (validation)
    const p_index = Math.floor((p - minVal) / binSize);
    const p_y = HISTO_HEIGHT - (p_index + 0.5) * barHeight;
    histoCtx.strokeStyle = 'red';
    histoCtx.lineWidth = 2;
    histoCtx.beginPath();
    histoCtx.moveTo(0, p_y);
    histoCtx.lineTo(HISTO_WIDTH, p_y);
    histoCtx.stroke();
    
    // Label the histogram for clarity
    histoCtx.fillStyle = '#333';
    histoCtx.font = '10px Arial';
    histoCtx.fillText(\`Distribution of f(N)\`, 5, 10);
    histoCtx.fillText(\`(N=\${N}, M=\${M})\`, 5, 25);
}


// --- MAIN SIMULATION FUNCTION ---

function startSimulation() {
    const allTrajectories = [];
    const finalFrequencies = [];

    // Reset result text while running
    document.getElementById('average-result').innerHTML = \`Average Final Frequency (f(N)): <span style="color: orange;">Running...</span>\`;

    for (let m = 0; m < M; m++) {
        const trajectory = runTrajectory();
        allTrajectories.push(trajectory);
        // Collect the last point f(N) for the histogram
        finalFrequencies.push(trajectory[N - 1].f_n); 
    }
    
    drawMainChart(allTrajectories);
    drawHistogram(finalFrequencies);
    
    // Calculate and display average final frequency
    const averageF = finalFrequencies.reduce((sum, f) => sum + f, 0) / M;
    document.getElementById('average-result').innerHTML = 
        \`Average Final Frequency (f(N)): <strong><span style="color: #3b82f6;">\${averageF.toFixed(4)}</span></strong> (Target p: \${p})\`;
}


// Start simulation and code display automatically on load
document.addEventListener('DOMContentLoaded', () => {
    displayScriptCode();
    startSimulation();
});
`;
    // ********* FINE DEL CONTENUTO DEL FILE JS *********

    document.getElementById('script-output').textContent = scriptContent.trim();
}

// Start simulation and code display automatically on load
document.addEventListener('DOMContentLoaded', () => {
    displayScriptCode(); // Chiamata per mostrare il codice
    startSimulation();
});