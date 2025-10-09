import Api from './api.js';
import State from './state.js';
import { cards, showCard, showDom, misc, showStatusMessage, hideStatus, showNavigationLinks, handleNavigation, showApiSetupStatus } from './dom.js';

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
    
    // Set processing state
    setProcessingState(true);
    showStatusMessage('<span class="spinner"></span>Validating your API key...', 'processing');
    
    try {
        // Validate the API key
        try {

            // Just calling an endpoint to verify the API key
            await Api.listCustomers();

            // Hide the status message
            hideStatus();
        
            // API key is valid - go directly to the next card
            // Store API key in app state
            State.apiKey = apiKey;
            
            // Go directly to the API Key received card
            showCard(cards.generateOnboarding);
            showDom(misc.startOver);
            
            // Show all navigation links since API key is validated
            showNavigationLinks();
            showApiSetupStatus();
            // Set the onboarding tab as active
            handleNavigation('onboarding');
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

// Function to set processing state
export const setProcessingState = (isProcessing) => {
    const setupCard = document.querySelector(cards.welcome);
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