export const cards = {
    welcome: '#setupCard',
    generateOnboarding: '#onboardingUrlCard',
    webhooks: '#webhooksCard',
    orders: '#ordersCard',
};

const STATUS_MESSAGE = '#statusMessage';

export const misc = {
    startOver: '#startOverContainer',
};

export const showCard = (card) => {
    Object.values(cards).forEach(card => {
        hideCard(card);
    });
    document.querySelector(card).classList.remove('hidden');
}

export const hideCard = (card) => {
    document.querySelector(card).classList.add('hidden');
}

export const showDom = (dom, className = 'hidden') => {
    document.querySelector(dom).classList.remove(className);
}

export const hideDom = (dom, className = 'hidden') => {
    document.querySelector(dom).classList.add(className);
}

// Navigation management functions
export const hideNavigationLinks = () => {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        // Keep the API Setup link visible, hide the rest
        const link = item.querySelector('.nav-link');
        if (link && link.getAttribute('data-step') !== 'setup') {
            item.classList.add('hidden');
        }
    });
}

export const showNavigationLinks = () => {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('hidden');
    });
}

// API Setup status management
export const showApiSetupStatus = () => {
    const apiSetupStatus = document.getElementById('apiSetupStatus');
    const apiSetupMessage = document.getElementById('apiSetupMessage');
    
    if (apiSetupStatus) {
        apiSetupStatus.classList.remove('hidden');
    }
    if (apiSetupMessage) {
        apiSetupMessage.classList.add('hidden');
    }
}

export const hideApiSetupStatus = () => {
    const apiSetupStatus = document.getElementById('apiSetupStatus');
    const apiSetupMessage = document.getElementById('apiSetupMessage');
    
    if (apiSetupStatus) {
        apiSetupStatus.classList.add('hidden');
    }
    if (apiSetupMessage) {
        apiSetupMessage.classList.remove('hidden');
    }
}

export const setDom = (dom, value) => {
    document.querySelector(dom).innerHTML = value;
}

// Navigation handler function
export const handleNavigation = (step) => {
    // Remove active class from all nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Add active class to current nav link (only if it exists)
    const currentLink = document.querySelector(`[data-step="${step}"]`);
    if (currentLink) {
        currentLink.classList.add('active');
    }
    
    // Update URL hash
    window.location.hash = step;
    
    // Show the appropriate card based on step
    switch (step) {
        case 'setup':
            showCard(cards.welcome);
            break;
        case 'onboarding':
            showCard(cards.generateOnboarding);
            break;
        case 'webhooks':
            showCard(cards.webhooks);
            break;
        case 'orders':
            showCard(cards.orders);
            break;
        default:
            showCard(cards.welcome);
    }
}

// Function to get current step from URL hash
export const getCurrentStepFromUrl = () => {
    const hash = window.location.hash.substring(1); // Remove the # symbol
    return hash || 'setup'; // Default to 'setup' if no hash
}

export const buttons = {
    continue: '#continueBtn',
    reset: '#startOverBtn',
    generateOnboardingUrl: '#generateOnboardingUrlBtn',
};

let existingStatusTimeout = null;

const showStatus = (status) => {
    if (existingStatusTimeout) {
        clearTimeout(existingStatusTimeout);
    }
    showDom(status, 'status-hidden');
    existingStatusTimeout = setTimeout(() => {
        hideDom(status, 'status-hidden');
    }, 3000);
}

export const hideStatus = () => {
    hideDom(STATUS_MESSAGE, 'status-hidden');
}

// Function to show status message
export const showStatusMessage = (message, type) => {
    const statusDiv = document.querySelector(STATUS_MESSAGE);
    statusDiv.innerHTML = message;
    statusDiv.className = `status-message status-${type}`;
    showStatus(STATUS_MESSAGE);
}