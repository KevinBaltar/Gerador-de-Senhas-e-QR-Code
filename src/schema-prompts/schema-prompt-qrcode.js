import chalk from "chalk";


const promptQRCode = [{
    name: "link",
    description: "Digite o link para gerar o QRCode",
    },
    {
        name: "type",
        description: "Escolha entre o tipo ( 1- Normal ou ( 2- Terminal",
        pattern: /^[1-2]+$/,
        message: chalk.red("Escolha apenas entre 1 e 2"),
        required: true
    }

];


export default promptQRCode;