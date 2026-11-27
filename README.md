# 01 - Primeiro Projeto Back End (Node.js + Express)

Atividade de **Programação Back-End I** — 2º Ano C: criação do primeiro servidor back end com Node.js e Express.

## Estrutura

```
01-primeiro-projeto-backend/
└── backend/
    ├── package.json   # configurações e dependências do projeto
    └── src/
        └── app.js     # arquivo principal: cria e liga o servidor
```

## Passo a passo feito

1. Criar a pasta do projeto e, dentro dela, a pasta `backend`.
2. Abrir a pasta `backend` no VS Code e abrir o terminal.
3. Inicializar o projeto: `npm init -y` (gera o `package.json`).
4. No `package.json`, adicionar `"type": "module"` para poder usar `import`.
5. Criar a pasta `src` e o arquivo principal `src/app.js`.
6. Instalar o Express: `npm install express@4`.
7. Importar o Express, criar o `app`, criar a rota `GET /busca` e ligar o servidor na porta 3000 com `app.listen`.

## Como executar

```bash
cd backend
npm install
npm start
```

Depois, acesse no navegador:

- http://localhost:3000 → mensagem de servidor funcionando
- http://localhost:3000/busca → `Resposta retornada` (e no terminal aparece `enviado`)
