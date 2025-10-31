// src/components/Chatbot.tsx

import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types'; // Importa a tipagem que criamos

// URL do nosso backend (Rodando na porta 3001)
const API_URL = 'http://localhost:3001/chat';

/**
 * @component Chatbot
 * @description Componente principal da interface do chatbot.
 * Gerencia o estado das mensagens e a comunicação com o backend.
 */
const Chatbot: React.FC = () => {
    // Estado para armazenar o histórico de todas as mensagens
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: "Olá! Sou o EcoTrade Bot, seu assistente. Pergunte-me sobre o projeto!", sender: 'bot' }
    ]);
    // Estado para o texto que o usuário está digitando
    const [input, setInput] = useState<string>('');
    // Estado para desativar o input enquanto o bot responde
    const [isLoading, setIsLoading] = useState<boolean>(false);
    
    // Ref para manter o scroll sempre na última mensagem
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Efeito para rolar automaticamente para a última mensagem
    useEffect(() => {
        // Garantir que o scroll aconteça sempre que o array de mensagens mudar
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]); 

    /**
     * @function handleSendMessage
     * @description Envia a mensagem do usuário para o backend e processa a resposta.
     */
    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault(); 
        if (!input.trim() || isLoading) return; 

        const userMessage: Message = {
            id: Date.now().toString() + '_user', 
            text: input.trim(),
            sender: 'user',
        };

        // 1. Adiciona a mensagem do usuário e limpa o input
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsLoading(true); // Começa a carregar

        try {
            // 2. Faz a requisição POST para o backend
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: userMessage.text }),
            });

            if (!response.ok) {
                // Se o status HTTP não for 200-299, lança um erro
                throw new Error(`Erro do servidor: ${response.status}`);
            }

            // 3. Recebe e extrai o corpo JSON da resposta
            const data = await response.json();
            
            const botMessage: Message = {
                id: Date.now().toString() + '_bot',
                text: data.message, // Usa a resposta do nosso backend
                sender: 'bot',
            };

            // 4. Adiciona a resposta do bot ao estado
            setMessages((prev) => [...prev, botMessage]);

        } catch (error) {
            console.error('Erro na comunicação com o backend:', error);
            // Mensagem de erro amigável para o usuário
            setMessages((prev) => [...prev, {
                id: Date.now().toString() + '_error',
                text: '❌ Não foi possível conectar ao bot. Verifique se o servidor backend (porta 3001) está rodando.',
                sender: 'bot'
            }]);
        } finally {
            setIsLoading(false); // Finaliza o carregamento
        }
    };

    return (
        <div className="chatbot-container">
            <header className="chatbot-header">
                <h2>EcoTrade Chatbot 💬</h2>
            </header>

            {/* Área de Visualização das Mensagens */}
            <div className="chatbot-messages">
                {messages.map((msg) => (
                    <div 
                        key={msg.id} 
                        className={`message-bubble ${msg.sender === 'user' ? 'user-message' : 'bot-message'}`}
                    >
                        <p>{msg.text}</p>
                    </div>
                ))}
                
                {/* Indicador de carregamento/digitando */}
                {isLoading && (
                    <div className="message-bubble bot-message loading-indicator">
                        <p>Digitando...</p>
                    </div>
                )}

                {/* Ref para garantir o scroll automático */}
                <div ref={messagesEndRef} />
            </div>

            {/* Formulário de Input */}
            <form className="chatbot-input-form" onSubmit={handleSendMessage}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={isLoading ? "Aguarde a resposta..." : "Digite sua mensagem..."}
                    disabled={isLoading}
                />
                <button type="submit" disabled={isLoading}>
                    {isLoading ? '💬' : 'Enviar'}
                </button>
            </form>
        </div>
    );
};

export default Chatbot;