// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import CryptoJS from 'crypto-js';

// ---------------------------------------------------------------- Secret Key from .env ----------------------------------------------------------------

const SECRET_KEY = import.meta.env.VITE_COOKIE_SECRET;
// ---------------------------------------------------------------- Encrypt Function ----------------------------------------------------------------

export const encrypt = (data) => {
    try {
        const dataString = typeof data === 'string' ? data : JSON.stringify(data);
        return CryptoJS.AES.encrypt(dataString, SECRET_KEY).toString();
    } catch (error) {
        console.error('Encryption error:', error);
        return null;
    }
};

// ---------------------------------------------------------------- Decrypt Function ----------------------------------------------------------------

export const decrypt = (ciphertext) => {
    try {
        const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
        return bytes.toString(CryptoJS.enc.Utf8);
    } catch (error) {
        console.error('Decryption error:', error);
        return null;
    }
};
