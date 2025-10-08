import { Api } from './api.js';


// App state management
const APP_STATE_KEY = 'rampApiAppState';

// Initialize app state object
let appState = {
    apiKey: null,
    initialized: false,
    timestamp: null
};

// Set current year dynamically
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Function to save app state to sessionStorage
function saveAppState() {
    appState.timestamp = new Date().toISOString();
    sessionStorage.setItem(APP_STATE_KEY, JSON.stringify(appState));
}

// Function to load app state from sessionStorage
function loadAppState() {
    const savedState = sessionStorage.getItem(APP_STATE_KEY);
    if (savedState) {
        try {
            appState = JSON.parse(savedState);
            return true;
        } catch (error) {
            console.error('Error parsing saved app state:', error);
            return false;
        }
    }
    return false;
}

// Function to handle key press events
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        processApiKey();
    }
}

// Function to show status message
function showStatusMessage(message, type) {
    const statusDiv = document.getElementById('statusMessage');
    statusDiv.innerHTML = message;
    statusDiv.className = `status-message status-${type}`;
    statusDiv.style.display = 'block';
}

// Function to hide status message
function hideStatusMessage() {
    const statusDiv = document.getElementById('statusMessage');
    statusDiv.style.display = 'none';
}

// Function to set processing state
function setProcessingState(isProcessing) {
    const setupCard = document.getElementById('setupCard');
    const continueBtn = document.getElementById('continueBtn');
    
    if (isProcessing) {
        setupCard.classList.add('processing');
        continueBtn.innerHTML = '<span class="spinner"></span>Validating API Key...';
        continueBtn.disabled = true;
    } else {
        setupCard.classList.remove('processing');
        continueBtn.innerHTML = 'Continue';
        continueBtn.disabled = false;
    }
}

// Function to process API key input
async function processApiKey() {
    const apiKeyInput = document.getElementById('apiKey');
    const apiKey = apiKeyInput.value.trim();
    
    if (!apiKey) {
        showStatusMessage('Please enter your API key', 'error');
        return;
    }

    api = new Api(apiKey);
    
    // Hide any previous status messages
    hideStatusMessage();
    
    // Set processing state
    setProcessingState(true);
    showStatusMessage('<span class="spinner"></span>Validating your API key...', 'processing');
    
    try {
        // Validate the API key
        try {
            await api.listWallets();
        
            // API key is valid - go directly to the next card
            // Store API key in app state
            appState.apiKey = apiKey;
            appState.initialized = true;
            
            // Save to sessionStorage
            saveAppState();
            
            // Go directly to the API Key received card
            showApiKeyReceivedCard();
        } catch (error) {
            // API key is invalid
            let errorMessage = '❌ Something went wrong, try again later';
            showStatusMessage(errorMessage, 'error');
            
            // Reset processing state
            setProcessingState(false);
            
            apiKeyInput.value = '';
            apiKeyInput.focus();
        }
    } catch (error) {
        console.error('Error during API validation:', error);
        showStatusMessage('❌ Something went wrong, try again later', 'error');
        setProcessingState(false);
    }
}

// Function to show the API Key received card
function showApiKeyReceivedCard() {
    document.getElementById('setupCard').style.display = 'none';
    document.getElementById('apiKeyReceivedCard').style.display = 'block';
}

// Function to show the setup card
function showSetupCard() {
    document.getElementById('setupCard').style.display = 'block';
    document.getElementById('apiKeyReceivedCard').style.display = 'none';
}

// Function to reset the app
function resetApp() {
    // Clear the app state
    appState = {
        apiKey: null,
        initialized: false,
        timestamp: null
    };
    
    // Remove from sessionStorage
    sessionStorage.removeItem(APP_STATE_KEY);
    
    // Clear the input field
    document.getElementById('apiKey').value = '';
    
    // Reset processing state and hide status messages
    setProcessingState(false);
    hideStatusMessage();
    
    // Show the setup card
    showSetupCard();
}

// Initialize the app on page load
function initializeApp() {
    if (loadAppState() && appState.initialized && appState.apiKey) {
        // If we have a valid saved state, show the API Key received card
        showApiKeyReceivedCard();
        api = new Api(appState.apiKey);
    } else {
        // Otherwise, show the setup card
        showSetupCard();
    }
}

let api = null;

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', initializeApp);