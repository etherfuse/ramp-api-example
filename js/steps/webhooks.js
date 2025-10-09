import api from '../api.js';
import { setDom } from '../dom.js';

export const loadWebhooks = async () => {
    const webhooks = await api.listWebhooks();
    setDom('#webhooks', JSON.stringify(webhooks.items, null, 2));
}