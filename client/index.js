import { getStockData } from "../server/server.js";

// DOM Elements
const tickerInput = document.getElementById('tickerInput');
const addBtn = document.getElementById('addBtn');
const reportBtn = document.getElementById('reportBtn');
const tickerList = document.getElementById('tickerList');
const loadingOverlay = document.getElementById('loadingOverlay');

// Store tickers
let tickers = [];

// Event Listeners
addBtn.addEventListener('click', addTicker);
reportBtn.addEventListener('click', getReport);
tickerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTicker();
    }
});

// Add Ticker Function
function addTicker() {
    const ticker = tickerInput.value.trim().toUpperCase();
    
    // Validate input
    if (ticker === '') {
        alert('Please enter a stock name');
        return;
    }
    
    if (!/^[A-Z0-9]+$/.test(ticker)) {
        alert('Ticker name can only contain letters and numbers');
        return;
    }
    
    // Check for duplicates
    if (tickers.includes(ticker)) {
        alert('Stock already added');
        return;
    }
    
    // Add to array
    tickers.push(ticker);
    
    // Clear input
    tickerInput.value = '';
    tickerInput.focus();
    
    // Update UI
    updateTickerList();
    updateReportButton();
}

// Remove Ticker Function
function removeTicker(ticker) {
    tickers = tickers.filter(t => t !== ticker);
    updateTickerList();
    updateReportButton();
}

// Update Ticker List Display
function updateTickerList() {
    if (tickers.length === 0) {
        tickerList.innerHTML = '<p class="empty-message">No tickers added yet</p>';
        return;
    }
    
    tickerList.innerHTML = tickers.map(ticker => `
        <div class="ticker-item">
            <span>${ticker}</span>
            <button class="remove-btn" onclick="removeTicker('${ticker}')">Remove</button>
        </div>
    `).join('');
}

// Update Report Button State
function updateReportButton() {
    if (tickers.length > 0) {
        reportBtn.disabled = false;
    } else {
        reportBtn.disabled = true;
    }
}

// Get Report Function
async function getReport() {
    let stockData=[];
    // Show loading overlay
    loadingOverlay.classList.remove('hidden');
    
    // Log selected tickers
    console.log('Creating report for tickers:', tickers);
    
    // Simulate report generation (in reality, this would be an API call)
    for(let i=0;i<tickers.length;i++){
        const data= await getStockData(tickers[i]);
        stockData.push(data);
    }

    console.log(stockData);
    // The loading wheel will keep rotating indefinitely until we implement actual report logic
}

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Initialize
updateTickerList();
updateReportButton();
