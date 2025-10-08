import Api from './api.js';
import State from './state.js';

window.showApiKeyReceivedCard = () => {
    document.getElementById('setupCard').style.display = 'none';
    document.getElementById('apiKeyReceivedCard').style.display = 'block';
}

// Function to process API key input
export const processApiKey = async () => {
    const apiKeyInput = document.getElementById('apiKey');
    const apiKey = apiKeyInput.value.trim();

    // Clear the input field
    apiKeyInput.value = '';

    if (!apiKey) {
        showStatusMessage('Please enter your API key', 'error');
        return;
    }

    Api.setApiKey(apiKey);
    
    // Hide any previous status messages
    hideStatusMessage();
    
    // Set processing state
    setProcessingState(true);
    showStatusMessage('<span class="spinner"></span>Validating your API key...', 'processing');
    
    try {
        // Validate the API key
        try {
            await Api.listWallets();
        
            // API key is valid - go directly to the next card
            // Store API key in app state
            State.apiKey = apiKey;
            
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

// Make available to HTML
window.processApiKey = processApiKey;

// Function to show status message
export const showStatusMessage = (message, type) => {
    const statusDiv = document.getElementById('statusMessage');
    statusDiv.innerHTML = message;
    statusDiv.className = `status-message status-${type}`;
    statusDiv.style.display = 'block';
}

// Function to hide status message
export const hideStatusMessage = () => {
    const statusDiv = document.getElementById('statusMessage');
    statusDiv.style.display = 'none';
}

// Function to set processing state
export const setProcessingState = (isProcessing) => {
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