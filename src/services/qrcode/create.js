import prompt from 'prompt';
import promptQRCode from '../../schema-prompts/schema-prompt-qrcode.js';
import handler from './hendler.js';

async function createQRCode() {
    prompt.start();

    prompt.get(promptQRCode, handler);
}

export default createQRCode;