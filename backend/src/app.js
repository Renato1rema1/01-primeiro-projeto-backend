// Importa o Express (framework que ajuda a criar o servidor e as rotas).
// O import só funciona porque no package.json colocamos "type": "module".
import express from 'express';

// Cria um molde completo do servidor: o "app" representa o servidor
// e dá acesso a todas as ferramentas (métodos) que vêm prontas no Express.
const app = express();

// Porta onde o servidor vai "morar" dentro do computador (3000 é a padrão que usamos).
const PORTA = 3000;

// ---------------- ROTAS ----------------
// app.get recebe dois parâmetros:
// 1º) o caminho (rota) que o front end vai acessar
// 2º) uma arrow function com a requisição (req) e a resposta (res)

// Rota principal: http://localhost:3000/
app.get('/', (req, res) => {
  res.send('Servidor funcionando! Acesse /busca para testar a rota.');
});

// Rota de busca: http://localhost:3000/busca
app.get('/busca', (req, res) => {
  console.log('enviado'); // mensagem para o desenvolvedor, aparece no terminal
  res.send('Resposta retornada'); // send envia a informação para o front end
});

// ---------------- SERVIDOR ----------------
// Liga o servidor e configura a porta.
// app.listen recebe dois parâmetros: o número da porta e uma arrow function.
app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
