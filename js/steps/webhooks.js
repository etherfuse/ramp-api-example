import api from '../api.js';
import { setDom, showDom, hideDom, showStatusMessage } from '../dom.js';

export const loadWebhooks = async () => {
    const webhooks = await api.listWebhooks();
    setDom('#webhooks', JSON.stringify(webhooks.items, null, 2));
    
    // Update webhook list in delete tab
    updateWebhookList(webhooks.items);
}


export const updateWebhookList = (webhooks) => {
    const webhookList = document.getElementById('webhookList');
    if (webhookList) {
        webhookList.innerHTML = '';
        
        if (webhooks.length === 0) {
            webhookList.innerHTML = '<p style="color: rgba(255, 255, 255, 0.7); text-align: center; padding: 20px;">No webhooks found.</p>';
            return;
        }
        
        webhooks.forEach(webhook => {
            const webhookItem = document.createElement('div');
            webhookItem.className = 'webhook-item';
            webhookItem.setAttribute('data-webhook-id', webhook.id);
            
            webhookItem.innerHTML = `
                <div class="webhook-info">
                    <h4>${webhook.eventType}</h4>
                    <p>ID: ${webhook.id}</p>
                    <p>URL: ${webhook.url}</p>
                </div>
                <div class="webhook-actions">
                    <button class="btn webhook-delete-btn">Delete</button>
                </div>
            `;
            
            // Add event listener to the delete button
            const deleteBtn = webhookItem.querySelector('.webhook-delete-btn');
            const deleteHandler = async () => {
                await handleWebhookDelete(webhook.id, webhookItem);
            };
            deleteBtn.addEventListener('click', deleteHandler);
            
            // Store the handler reference for cleanup
            deleteBtn._deleteHandler = deleteHandler;
            
            webhookList.appendChild(webhookItem);
        });
    }
}

const handleWebhookDelete = async (webhookId, webhookElement) => {
    if (confirm('Are you sure you want to delete this webhook? This action cannot be undone.')) {
        try {
            await api.removeWebhook(webhookId);
            
            // Remove the webhook element from DOM
            webhookElement.remove();
            
            // Check if there are any webhooks left
            const webhookList = document.getElementById('webhookList');
            const remainingWebhooks = webhookList.querySelectorAll('.webhook-item');
            
            if (remainingWebhooks.length === 0) {
                webhookList.innerHTML = '<p style="color: rgba(255, 255, 255, 0.7); text-align: center; padding: 20px;">No webhooks found.</p>';
            }
            
            // Also update the observe dropdown
            await loadWebhooks();
            
        } catch (error) {
            console.error('Error deleting webhook:', error);
            showStatusMessage('Error deleting webhook. Please try again.', 'error');
        }
    }
}

export const createWebhook = async () => {
    const webhookId = document.getElementById('webhookId').value;
    const eventType = document.getElementById('eventType').value;
    const webhookUrl = document.getElementById('webhookUrl').value;
    
    if (!webhookId || !eventType || !webhookUrl) {
        showStatusMessage('Please fill in all required fields.', 'error');
        return;
    }
    
    try {
        const webhookData = {
            id: webhookId,
            eventType: eventType,
            url: webhookUrl
        };
        
        await api.createWebhook(webhookData);
        
        // Clear form fields
        document.getElementById('webhookId').value = '';
        document.getElementById('eventType').value = '';
        document.getElementById('webhookUrl').value = '';
        
        // Show success message
        showStatusMessage('Webhook created successfully!', 'success');
        
        // Reload webhooks to update all tabs
        await loadWebhooks();
        
    } catch (error) {
        console.error('Error creating webhook:', error);
        showStatusMessage('Error creating webhook. Please try again.', 'error');
    }
}

