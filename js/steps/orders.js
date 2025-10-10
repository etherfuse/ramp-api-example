import api from '../api.js';
import { setDom } from '../dom.js';

export const loadOrders = async () => {
    const orders = await api.listOrders();
    setDom('#orders', JSON.stringify(orders.items, null, 2));
}

export const lookupOrder = async (orderId) => {
    const orderDetails = await api.getOrderDetails(orderId);
    setDom('#orderDetails', JSON.stringify(orderDetails, null, 2));
    document.querySelector('#orderDetails').classList.remove('hidden');
}

export const createOrder = async () => {
    const orderId = document.getElementById('orderId').value;
    const bankAccountId = document.getElementById('bankAccountIdOrder').value;
    const publicKey = document.getElementById('publicKeyOrder').value;
    const blockchain = document.getElementById('blockchain').value;
    const direction = document.getElementById('direction').value;
    const memo = document.getElementById('memo').value;
    const optionalPayerAccountId = document.getElementById('optionalPayerAccountId').value;
    const amountField = document.getElementById('amountField').value;
    
    if (!orderId || !bankAccountId || !publicKey || !blockchain || !direction || !amountField) {
        alert('Please fill in all required fields.');
        return;
    }
    
    try {
        const orderData = {
            orderId,
            bankAccountId,
            publicKey,
            blockchain,
            direction,
            memo: memo || undefined,
            optionalPayerAccountId: optionalPayerAccountId || undefined
        };
        
        // Add the appropriate amount field based on direction
        if (direction === 'offramp') {
            orderData.tokenAmount = amountField;
        } else {
            orderData.fiatAmount = amountField;
        }
        
        const result = await api.createOrder(orderData);
        setDom('#order', JSON.stringify(result, null, 2));
        document.querySelector('#order').classList.remove('hidden');
        
        // Reload orders to update the list
        await loadOrders();
        
    } catch (error) {
        console.error('Error creating order:', error);
        showStatusMessage(error, 'error');
    }
}