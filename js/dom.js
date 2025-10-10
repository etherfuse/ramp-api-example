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
    // Hide all cards first
    Object.values(cards).forEach(cardSelector => {
        hideCard(cardSelector);
    });
    
    // Show the selected card with animation
    const cardElement = document.querySelector(card);
    if (cardElement) {
        cardElement.classList.remove('hidden');
        // Add animation class for smooth transition
        cardElement.classList.add('card-show');
        
        // Remove animation class after animation completes
        setTimeout(() => {
            cardElement.classList.remove('card-show');
        }, 400);
    }
}

export const hideCard = (card) => {
    const cardElement = document.querySelector(card);
    if (cardElement) {
        cardElement.classList.add('hidden');
        cardElement.classList.remove('card-show');
    }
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
    const element = document.querySelector(dom);
    
    // Check if this element is a collapsible container
    if (element.classList.contains('pre-container')) {
        // If it's a collapsible container, update the content wrapper inside it
        const contentWrapper = element.querySelector('.pre-content');
        if (contentWrapper) {
            contentWrapper.innerHTML = value;
        } else {
            // Fallback to updating the container itself
            element.innerHTML = value;
        }
    } else {
        // Regular element, update normally
        element.innerHTML = value;
    }
    
    // Reinitialize collapsible pre tags after content update
    setTimeout(() => {
        initializeCollapsiblePreTags();
    }, 100);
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
            // Default to create-webhook tab when navigating to webhooks
            switchTab('create-webhook');
            break;
        case 'orders':
            showCard(cards.orders);
            // Default to create-order tab when navigating to orders
            switchTab('create-order');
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

// Function to make pre tags collapsible
export const makePreCollapsible = (preElement) => {
    if (preElement.classList.contains('collapsible-setup')) {
        return; // Already set up
    }
    
    const content = preElement.textContent;
    const lines = content.split('\n');
    
    // Only make collapsible if content is long enough
    if (lines.length <= 10 && content.length < 500) {
        return;
    }
    
    // Store current scroll position
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Create container
    const container = document.createElement('div');
    container.className = 'pre-container';
    
    // Preserve the original pre element's ID and classes
    if (preElement.id) {
        container.id = preElement.id;
    }
    if (preElement.className) {
        container.className += ' ' + preElement.className;
    }
    
    // Create toggle button
    const toggle = document.createElement('button');
    toggle.className = 'pre-toggle';
    toggle.textContent = 'Show More';
    
    // Create content wrapper
    const contentWrapper = document.createElement('div');
    contentWrapper.className = 'pre-content collapsed';
    contentWrapper.innerHTML = preElement.innerHTML;
    
    // Replace the pre element
    preElement.parentNode.insertBefore(container, preElement);
    container.appendChild(contentWrapper);
    container.appendChild(toggle);
    preElement.remove();
    
    // Restore scroll position immediately and prevent any scroll behavior
    requestAnimationFrame(() => {
        window.scrollTo(0, scrollTop);
    });
    
    // Add click handler
    toggle.addEventListener('click', () => {
        if (contentWrapper.classList.contains('collapsed')) {
            contentWrapper.classList.remove('collapsed');
            contentWrapper.classList.add('expanded');
            toggle.textContent = 'Show Less';
        } else {
            contentWrapper.classList.remove('expanded');
            contentWrapper.classList.add('collapsed');
            toggle.textContent = 'Show More';
        }
    });
    
    preElement.classList.add('collapsible-setup');
}

// Function to initialize all collapsible pre tags
export const initializeCollapsiblePreTags = () => {
    const preTags = document.querySelectorAll('pre');
    preTags.forEach(makePreCollapsible);
}

// Tab functionality
export const initializeTabs = () => {
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
}

export const switchTab = (tabId) => {
    // Remove active class from all tab buttons and content
    const allTabButtons = document.querySelectorAll('.tab-button');
    const allTabContent = document.querySelectorAll('.tab-content');
    
    allTabButtons.forEach(btn => btn.classList.remove('active'));
    allTabContent.forEach(content => content.classList.remove('active'));
    
    // Add active class to selected tab button and content
    const activeButton = document.querySelector(`[data-tab="${tabId}"]`);
    const activeContent = document.getElementById(`${tabId}-tab`);
    
    if (activeButton && activeContent) {
        activeButton.classList.add('active');
        activeContent.classList.add('active');
    }
}

// General animation utility functions
export const animateContent = (element, animationClass = 'content-animate') => {
    if (element) {
        element.classList.add(animationClass);
        setTimeout(() => {
            element.classList.remove(animationClass);
        }, 300);
    }
}

export const showWithAnimation = (selector, animationClass = 'content-animate') => {
    const element = document.querySelector(selector);
    if (element) {
        element.classList.remove('hidden');
        animateContent(element, animationClass);
    }
}