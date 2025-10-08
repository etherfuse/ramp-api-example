import Api from './api.js';
import { hideStatusMessage, processApiKey, setProcessingState } from './setup-key.js';
import State from './state.js';

// Set current year dynamically
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Function to handle key press events
window.handleKeyPress = (event) => {
    if (event.key === 'Enter') {
        processApiKey();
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
window.resetApp = () => {
    
    // Remove from sessionStorage
    State.clearAppState();
    
    // Reset processing state and hide status messages
    setProcessingState(false);
    hideStatusMessage();
    
    // Show the setup card
    showSetupCard();
}

// Initialize the app on page load
function initializeApp() {
    if (State.hasValidApiKey()) {
        // If we have a valid saved state, show the API Key received card
        showApiKeyReceivedCard();
        api = new Api(State.apiKey);
    } else {
        // Otherwise, show the setup card
        showSetupCard();
    }
}

let api = null;

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', initializeApp);