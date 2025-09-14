export interface Chat {
    id: string;
    name: string;
    lastMessage: string;
    lastMessageTime: Date;
}

export interface Message {
    id: string;
    chatId: string;
    sender: string;
    content: string;
    timestamp: Date;
}