// ---------------------------------------------------------------- CryptoJS import ----------------------------------------------------------------
import CryptoJS from 'crypto-js';


const SECRET_KEY = import.meta.env.COOKIE_SECRET;

export const encrypt = (data) => {
    return CryptoJS.AES.encrypt(data, SECRET_KEY).toString();
};

export const decrypt = (ciphertext) => {
    const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
};
