class Api {
    constructor() {
        this.prefix = 'https://api.etherfuse.com/ramp';
    }

    setApiKey(apiKey) {
        this.apiKey = apiKey;
        this.headers = {
            'Authorization': this.apiKey,
            'Accept': 'application/json',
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
        try {
            const url = await fetch(`${this.prefix}/onboarding-url`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify(rampData)
            })

            if (!url.ok) {
                throw {
                    success: false,
                    message: await url.text()
                }
            }

            return await url.json();
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    async listCustomers() {
        return await fetch(`${this.prefix}/customers`, {
            method: 'POST',
            headers: this.headers,
            body: JSON.stringify({
                pageSize: 10,
                pageNumber: 0
            })
        }).then(response => response.json());
    }

    async listWebhooks() {
        return await fetch(`${this.prefix}/webhooks`, {
            method: 'POST',
            headers: this.headers,
            body: JSON.stringify({
                pageSize: 10,
                pageNumber: 0
            })
        }).then(response => response.json());
    }

    async listOrders() {
        return await fetch(`${this.prefix}/orders`, {
            method: 'POST',
            headers: this.headers,
            body: JSON.stringify({
                pageSize: 3,
                pageNumber: 0
            })
        }).then(response => response.json());
    }
}

export default new Api();