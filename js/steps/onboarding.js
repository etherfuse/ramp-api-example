import { setDom, showDom, showStatusMessage } from "../dom.js";
import Api from "../api.js";

import { v4 as uuidv4 } from 'uuid';
import { onClick } from "../utils.js";

const setDefaultValues = () => {
    const customerId = document.getElementById('customerId');
    const bankAccountId = document.getElementById('bankAccountId');
    const blockchain = document.getElementById('blockchain');
    
    customerId.placeholder = uuidv4();
    bankAccountId.placeholder = uuidv4();
    blockchain.value = 'solana';
}

export const submitOnboardingUrl = async () => {
    const customerId = document.getElementById('customerId').value;
    const bankAccountId = document.getElementById('bankAccountId').value;
    const publicKey = document.getElementById('publicKey').value;
    const blockchain = document.getElementById('blockchain').value;

    try {
        const onboardingUrl = await Api.generateOnboardingUrl({
            customerId,
            bankAccountId,
            publicKey,
            blockchain
        });

        showStatusMessage('✅ Onboarding URL generated successfully', 'success');

        const url = onboardingUrl.preSignedUrl;
        setDom('#onboardingUrl', url);
        showDom('#onboardingUrl');
        showDom('#openOnboardingUrlBtn');
        onClick('#openOnboardingUrlBtn', () => {
            window.open(url, '_blank');
        });
    } catch (error) {
        console.error(error);
        showStatusMessage('❌ ' + (error.message || 'Something went wrong'), 'error');
    }
};

setDefaultValues();