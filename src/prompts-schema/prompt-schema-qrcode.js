import chalk from "chalk";

const promptSchemaQRCode = [
{
    name: "link",
    description: chalk.yellow("Digite o link que deseja gerar o QR Code:"),
},
{
    name: "type",
    description: chalk.yellow("Escolha entre o tipo de QR Code (1-normal ou 2- terminal)"),
    pattern: /^[1-2]+$/,
    message: chalk.red("Escolha apenas entre 1 ou 2"),
    required: true
},

];

export default promptSchemaQRCode;