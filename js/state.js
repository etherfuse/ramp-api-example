class State {

    // App state management
    #APP_STATE_KEY = 'rampApiAppState';
    
    #state = {
        apiKey: null,
    }

    constructor (state) {
        this.#state = state || this.#state;
    }

    saveAppState() {
        sessionStorage.setItem('appState', JSON.stringify(this.#state));
    }

    clearAppState() {
        sessionStorage.removeItem(this.#APP_STATE_KEY);
    }

    loadAppState() {
        const savedState = sessionStorage.getItem(this.#APP_STATE_KEY);
        if (savedState) {
            this.#state = JSON.parse(savedState);
        }
    }

    get apiKey() {
        return this.#state.apiKey;
    }

    set apiKey(apiKey) {
        this.#state.apiKey = apiKey;
        this.saveAppState();
    }

    hasValidApiKey() {
        return this.#state.apiKey && this.#state.apiKey.length > 0;
    }
}

export default new State();