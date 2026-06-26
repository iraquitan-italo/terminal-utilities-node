import qr from "qrcode-terminal";
import chalk from "chalk";

async function handle(err, result) {
    if (err) {
        console.error("Erro ao gerar QR Code:", err);
        return;
    }

    const isSmall = result.type == 2;
    qr.generate(result.link, { small: isSmall }, function (qrcode) {
        console.log(chalk.green("QR Code gerado com sucesso!:\n" + qrcode));
        console.log(qrcode);
    });
}

export default handle;