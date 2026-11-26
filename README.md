# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Formulário de contato

1. No [painel do EmailJS](https://dashboard.emailjs.com/), conecte um serviço de e-mail e crie um template para o portfólio.
2. Configure **To Email** com `mariana.costa.lisboa078@gmail.com`, **From Email** com o endereço padrão do serviço e **Reply To** com `{{email}}`. Use um assunto fixo, como “Novo contato pelo portfólio”, e inclua `{{name}}`, `{{email}}` e `{{message}}` no corpo do template.
3. Copie `.env.example` para `.env.local` e preencha as três variáveis com o **Service ID**, o **Template ID** e a **Public Key** da conta. Reinicie o Vite após mudar o arquivo.
4. No ambiente de hospedagem, defina as mesmas variáveis antes de gerar um novo build. Abra a página publicada, envie uma mensagem de teste e confirme o recebimento no Gmail.

A chave pública é a única chave usada pelo front-end. O destinatário fica configurado no template do EmailJS.
