// server.ts

import express, { Request, Response } from 'express';
import cors from 'cors';

// 1. Configuração Inicial do Servidor
const app = express();
const PORT = 3001;

// 2. Middlewares
// CORS: Permite que o frontend em outra porta (geralmente 5173 para o Vite) acesse este backend.
app.use(cors());
// JSON: Permite que o Express leia o corpo da requisição em formato JSON.
app.use(express.json());

// Função simples para gerar uma resposta do bot
const generateBotResponse = (message: string): string => {
    const msg = message.toLowerCase();

    if (msg.includes('olá') || msg.includes('oi')) {
        return "Olá! Sou o Chatbot do EcoTrade. Como posso ajudar você com o seu projeto hoje?";
    }
    if (msg.includes('ecotrade') || msg.includes('projeto')) {
        return "O EcoTrade é um projeto focado em sustentabilidade e comércio ecológico. Quer saber mais sobre algum arquivo específico?";
    }
    if (msg.includes('vite') || msg.includes('react')) {
        return "Seu projeto usa uma excelente combinação: React, TypeScript e Vite. Foco total no desenvolvimento rápido!";
    }
    
    return "Desculpe, não entendi. Por favor, tente perguntar sobre o projeto EcoTrade, React ou Vite.";
};

// 3. Rota Principal do Chat (POST)
app.post('/chat', (req: Request, res: Response) => {
    // Adicionamos um pequeno delay para simular o tempo de processamento de um bot
    setTimeout(() => {
        const userMessage: string = req.body.message;

        if (!userMessage) {
            return res.status(400).json({ error: 'A mensagem é obrigatória.' });
        }

        console.log(`Mensagem recebida do frontend: "${userMessage}"`);

        // Geração da resposta do bot.
        const botResponse = generateBotResponse(userMessage);

        // Envio da resposta de volta para o frontend.
        res.json({ 
            message: botResponse,
            sender: 'bot', // Importante para o frontend
            timestamp: new Date().toISOString()
        });
    }, 500); // 500ms de atraso
});

// 4. Inicia o Servidor
app.listen(PORT, () => {
    console.log(`🤖 Backend do Chatbot rodando em http://localhost:${PORT}`);
});