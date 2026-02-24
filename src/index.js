import prompt from "prompt";
import mainPrompt from "./schema-prompts/schema-prompt-main.js";
import chalk from "chalk";
import createQRCode from "./services/qrcode/create.js";

import createPassword from "./services/password/create.js";

async function PromptSchemaMain() {
    prompt.start();

    prompt.get(mainPrompt, async (err, choose) => {
        if (err || !choose) return;
        
        if (choose.select == 1) { 
            await createQRCode();
        }
        if (choose.select == 2) {
            await createPassword();
        }
            
    });
    
}

PromptSchemaMain();