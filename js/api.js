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
        try {
            const response = await fetch(`${this.prefix}/wallets`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify({
                    pageSize: 10,
                    pageNumber: 0
                })
            });

            if (!response.ok) {
                throw {
                    success: false,
                    message: await response.text()
                }
            }

            return await response.json();
        } catch (error) {
            console.error(error);
            throw error;
        }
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
        try {
            const response = await fetch(`${this.prefix}/customers`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify({
                    pageSize: 10,
                    pageNumber: 0
                })
            });

            if (!response.ok) {
                throw {
                    success: false,
                    message: await response.text()
                }
            }

            return await response.json();
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    async listWebhooks() {
        try {
            const response = await fetch(`${this.prefix}/webhooks`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify({
                    pageSize: 10,
                    pageNumber: 0
                })
            });

            if (!response.ok) {
                throw {
                    success: false,
                    message: await response.text()
                }
            }

            return await response.json();
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    async listOrders() {
        try {
            const response = await fetch(`${this.prefix}/orders`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify({
                    pageSize: 3,
                    pageNumber: 0
                })
            });

            if (!response.ok) {
                throw {
                    success: false,
                    message: await response.text()
                }
            }

            return await response.json();
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    async removeWebhook(webhookId) {
        try {
            const response = await fetch(`${this.prefix}/webhook/${webhookId}`, {
                method: 'DELETE',
                headers: this.headers
            });

            if (!response.ok) {
                throw {
                    success: false,
                    message: await response.text()
                }
            }

            return true;
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    async createWebhook(webhookData) {
        try {
            const response = await fetch(`${this.prefix}/webhook`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify(webhookData)
            });

            if (!response.ok) {
                throw {
                    success: false,
                    message: await response.text()
                }
            }

            return await response.json();
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    async createOrder(orderData) {
        try {
            const response = await fetch(`${this.prefix}/order`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify(orderData)
            });

            if (!response.ok) {
                throw {
                    success: false,
                    message: await response.text()
                }
            }

            return await response.json();
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    async getOrderDetails(orderId) {
        try {
            const response = await fetch(`${this.prefix}/order/${orderId}`, {
                method: 'GET',
                headers: this.headers
            });

            if (!response.ok) {
                throw {
                    success: false,
                    message: await response.text()
                }
            }

            return await response.json();
        } catch (error) {
            console.error(error);
            throw error;
        }
    }
}

export default new Api();