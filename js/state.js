class State {

    // App state management
    #APP_STATE_KEY = 'rampApiAppState';
    
    #state = {
        apiKey: null,
        onboardingUrl: null,
    }

    constructor() {
        this.loadAppState();
    
        return new Proxy(this, {
            set: (target, key, value) => {
                target.#state[key] = value;
                this.saveAppState();
                return true;
            },
            get: (target, key, receiver) => {
                if (key in target.#state) {
                    return target.#state[key];
                }
                // For methods, bind them to the original target to preserve private field access
                const value = Reflect.get(target, key, receiver);
                if (typeof value === 'function') {
                    return value.bind(target);
                }
                return value;
            }
        });
    }

    saveAppState() {
        sessionStorage.setItem(this.#APP_STATE_KEY, JSON.stringify(this.#state));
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

    hasValidApiKey() {
        return this.#state.apiKey && this.#state.apiKey.length > 0;
    }
}

export default new State();