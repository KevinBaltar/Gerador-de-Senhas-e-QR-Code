import chalk from 'chalk';
import qr from 'qrcode-terminal';

async function handler(err, result) {
    if (err) {
        console.log(chalk.red("Ocorreu um erro na aplicação"));
        return;
    }

const isSmall = result.type == '2' || result.type == 2;
if (!result || !result.link) {
    console.log(chalk.red('Link inválido para gerar QRCode'));
    return;
}
qr.generate(String(result.link), { small: isSmall }, (qrcode) => {
    console.log(chalk.green("QRCode gerado com sucesso:\n"));
    console.log(qrcode);
});
}

export default handler;