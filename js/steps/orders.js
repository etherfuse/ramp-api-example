import api from '../api.js';
import { setDom } from '../dom.js';

export const loadOrders = async () => {
    const orders = await api.listOrders();
    setDom('#orders', JSON.stringify(orders.items, null, 2));
}