class Api {
    constructor() {
        this.prefix = 'https://api.etherfuse.com/ramp';
    }

    setApiKey(apiKey) {
        this.apiKey = apiKey;
        this.headers = {
            'Authorization': this.apiKey,
            'Content-Type': 'application/json'
        };
    }

    async listWallets() {
        return await fetch(`${this.prefix}/wallets`, {
            method: 'POST',
            headers: this.headers,
            body: JSON.stringify({
                pageSize: 10,
                pageNumber: 0
            })
        }).then(response => response.json());
    }

    /**
     * @param {*} rampData Should contain params from https://docs.etherfuse.com/api-reference/onboarding/generate-onboarding-url
     */
    async generateOnboardingUrl(rampData) {
        return await fetch(`${this.prefix}/onboarding-url`, {
            method: 'POST',
            headers: this.headers,
            body: JSON.stringify(rampData)
        }).then(response => response.json());
    }
}

export default new Api();