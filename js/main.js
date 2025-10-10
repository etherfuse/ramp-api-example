import { buttons, cards, hideDom, misc, showCard, showDom, hideNavigationLinks, showNavigationLinks, handleNavigation, getCurrentStepFromUrl, showApiSetupStatus, hideApiSetupStatus, setDom, initializeCollapsiblePreTags, initializeTabs, switchTab } from './dom.js';
import { processApiKey, setProcessingState } from './setup-key.js';
import State from './state.js';
import { onClick } from './utils.js';
import { submitOnboardingUrl } from './steps/onboarding.js';
import Api from './api.js';
import { loadWebhooks, createWebhook } from './steps/webhooks.js';
import { loadOrders, lookupOrder, createOrder } from './steps/orders.js';

// Set current year dynamically
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Function to reset the app
const resetApp = () => {
    
    // Remove from sessionStorage
    State.clearAppState();
    
    // Reset processing state and hide status messages
    setProcessingState(false);
    
    // Show the setup card and hide navigation links
    showCard(cards.welcome);
    hideDom(misc.startOver);
    setDom('#onboardingUrl', '');
    hideDom('#onboardingUrl');
    hideDom('#openOnboardingUrlBtn');
    hideNavigationLinks();
    hideApiSetupStatus();
    
    // Navigate to setup link
    handleNavigation('setup');
}

// Initialize the app on page load
function initializeApp() {
    // Setup initial buttons
    setupClicks();
    
    // Initialize collapsible pre tags
    initializeCollapsiblePreTags();
    
    // Initialize tabs
    initializeTabs();

    if (State.hasValidApiKey()) {
        // If we have a valid saved state, show navigation and handle URL-based routing
        Api.setApiKey(State.apiKey);
        showDom(misc.startOver);
        showNavigationLinks();
        showApiSetupStatus();

        // Load initial webhooks
        loadWebhooks();
        loadOrders();
        
        // Get the current step from URL hash
        const currentStep = getCurrentStepFromUrl();
        handleNavigation(currentStep);
    } else {
        // If no valid API key, always show setup card and redirect to setup URL
        showCard(cards.welcome);
        hideNavigationLinks();
        hideDom(misc.startOver);
        hideApiSetupStatus();
        
        // Redirect to setup URL if not already there
        const currentStep = getCurrentStepFromUrl();
        if (currentStep !== 'setup') {
            // Directly update the URL hash to setup
            window.location.hash = 'setup';
        }
    }
}

function setupClicks() {
    onClick(buttons.generateOnboardingUrl, submitOnboardingUrl);
    onClick(buttons.reset, resetApp);
    onClick(buttons.continue, processApiKey);
    
    // Setup lookup order button
    onClick('#lookupOrderBtn', async () => {
        const orderId = document.getElementById('lookupOrderId').value;
        if (orderId) {
            await lookupOrder(orderId);
        }
    });
    
    // Setup create webhook button
    onClick('#createWebhookBtn', createWebhook);
    
    // Setup create order button
    onClick('#createOrderBtn', createOrder);
    
    // Setup direction change handler for order form
    onClick('#direction', (e) => {
        updateAmountField(e.target.value);
    });
    
    // Setup navigation
    setupNavigation();
    
    // Setup URL hash change listener for browser back/forward
    setupHashChangeListener();
    
    // Setup mobile sidebar toggle
    setupMobileSidebar();
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const step = link.getAttribute('data-step');
            if (step) {
                // Only prevent default for internal navigation links
                e.preventDefault();
                handleNavigation(step);
            }
            // External links (without data-step) will work normally
        });
    });
}

function setupHashChangeListener() {
    window.addEventListener('hashchange', () => {
        // Only handle hash changes if API is set up
        if (State.hasValidApiKey()) {
            const currentStep = getCurrentStepFromUrl();
            handleNavigation(currentStep);
        }
    });
}

function setupMobileSidebar() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    
    if (!sidebarToggle || !sidebar || !sidebarOverlay) return;
    
    // Toggle sidebar
    const toggleSidebar = () => {
        sidebar.classList.toggle('open');
        sidebarOverlay.classList.toggle('open');
    };
    
    // Close sidebar
    const closeSidebar = () => {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('open');
    };
    
    // Event listeners
    sidebarToggle.addEventListener('click', toggleSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);
    
    // Close sidebar when clicking on nav links (mobile)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                closeSidebar();
            }
        });
    });
    
    // Close sidebar on window resize if it becomes desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeSidebar();
        }
    });
}

// Function to update amount field based on direction
function updateAmountField(direction) {
    const amountLabel = document.getElementById('amountLabel');
    const amountField = document.getElementById('amountField');
    
    if (direction === 'offramp') {
        amountLabel.textContent = 'tokenAmount (amount in tokens)';
        amountField.placeholder = 'Enter your tokenAmount...';
    } else {
        amountLabel.textContent = 'fiatAmount (amount in fiat currency)';
        amountField.placeholder = 'Enter your fiatAmount...';
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', initializeApp);