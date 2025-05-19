// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import CryptoJS from 'crypto-js';

// ---------------------------------------------------------------- Secret Key from .env ----------------------------------------------------------------

const SECRET_KEY = import.meta.env.COOKIE_SECRET;

// ---------------------------------------------------------------- Encrypt Function ----------------------------------------------------------------

export const encrypt = (data) => {
    try {
        return CryptoJS.AES.encrypt(data, SECRET_KEY).toString();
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
