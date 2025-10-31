// src/types.ts

/**
 * Define a estrutura de uma mensagem no chat.
 * @property {string} text - O conteúdo da mensagem.
 * @property {'user' | 'bot'} sender - Quem enviou a mensagem.
 * @property {string} id - Um identificador único para a mensagem.
 */
export interface Message {
    text: string;
    sender: 'user' | 'bot';
    id: string; // Para usar como 'key' no React
}