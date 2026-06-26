<div align="center">

# 📦 E-commerce Utilities CLI

Kit de utilidades para e-commerces desenvolvido em **Node.js**, executado diretamente pelo terminal.

O projeto reúne duas ferramentas úteis para aplicações de comércio eletrônico:

📱 Gerador de QR Codes

🔐 Gerador de Senhas Seguras

Desenvolvido durante um desafio da **Digital Innovation One (DIO)** com foco em modularização, automação e aplicações CLI.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CLI](https://img.shields.io/badge/CLI-Terminal-blue?style=for-the-badge)
![DIO](https://img.shields.io/badge/DIO-Challenge-0E76A8?style=for-the-badge)

</div>

---

# 📖 Sobre o projeto

Este projeto consiste em um kit de ferramentas para uso em aplicações de e-commerce, desenvolvido em Node.js e executado diretamente pelo terminal.

O sistema oferece duas funcionalidades principais:

- Gerador de QR Codes para links de produtos.
- Gerador de senhas seguras e personalizadas.

Toda a aplicação foi construída utilizando uma arquitetura modular, facilitando a manutenção e expansão do código.

---

# ✨ Funcionalidades

## 📱 QR Code

- ✅ Gerar QR Codes diretamente no terminal
- ✅ Converter links em QR Codes
- ✅ Fácil compartilhamento de páginas de produtos

## 🔐 Password Generator

- ✅ Gerar senhas aleatórias
- ✅ Senhas fortes
- ✅ Configuração através de prompts
- ✅ Utilização de caracteres permitidos

---

# 🛠 Tecnologias

- Node.js
- JavaScript (ES Modules)
- Chalk
- Prompt
- QRCode Terminal

---

# 📂 Estrutura do Projeto

```text
📦 ecommerce-utils-cli
│
├── src
│   ├── prompts-schema
│   ├── services
│   │   ├── password
│   │   └── qr-code
│   └── index.js
│
├── .env
├── package.json
└── README.md
```

---

# ⚙ Instalação

Clone o repositório

```bash
git clone https://github.com/SEU-USUARIO/ecommerce-utils-cli.git
```

Entre na pasta

```bash
cd ecommerce-utils-cli
```

Instale as dependências

```bash
npm install
```

---

# ▶ Como executar

```bash
npm start
```

---

# 💻 Exemplo de utilização

```text
Escolha a ferramenta

1 - QRCode
2 - Password

Digite a opção:
```

Após selecionar:

### QR Code

```text
Digite o link do produto:

https://loja.com/produto/123

QR Code gerado com sucesso!
```

### Password

```text
Senha gerada:

X7#a9Lp@2Mv!Q
```

---

# 📚 Bibliotecas utilizadas

| Biblioteca | Finalidade |
|------------|------------|
| chalk | Personalização das mensagens no terminal |
| prompt | Entrada de dados do usuário |
| qrcode-terminal | Geração de QR Codes diretamente no terminal |

---

# 🧠 Conceitos praticados

Durante o desenvolvimento foram aplicados conceitos como:

- Modularização
- Organização de projetos
- ES Modules
- Manipulação de prompts
- Separação de responsabilidades
- Estruturação de serviços
- Variáveis de ambiente (.env)
- Aplicações CLI
- Geração de QR Codes
- Geração de senhas seguras

---

# 🎯 Objetivos do desafio

- Desenvolver aplicações executadas pelo terminal.
- Criar um gerador de QR Codes para e-commerces.
- Trabalhar com bibliotecas externas.
- Organizar o projeto em módulos.
- Utilizar Node.js para automatizar tarefas.

---

# 🚀 Melhorias futuras

- [ ] Exportar QR Code em imagem (.png)
- [ ] Histórico de QR Codes gerados
- [ ] Copiar senha automaticamente para a área de transferência
- [ ] Interface gráfica
- [ ] Personalização das cores do QR Code
- [ ] Diferentes níveis de correção de erro
- [ ] Configuração por arquivo JSON

---

# 📚 Aprendizados

Este projeto contribuiu para consolidar conhecimentos em:

- Node.js
- Desenvolvimento de aplicações CLI
- Organização de projetos
- Utilização de bibliotecas externas
- Geração de QR Codes
- Manipulação de entrada do usuário
- Arquitetura modular
- Boas práticas de desenvolvimento

---

# 👨‍💻 Autor

**Iraquitan Ítalo**

[![GitHub](https://img.shields.io/badge/GitHub-Perfil-181717?style=for-the-badge&logo=github)](https://github.com/iraquitan-italo)

---

<div align="center">

⭐ Se este projeto foi útil ou interessante, deixe uma estrela no repositório!

</div>