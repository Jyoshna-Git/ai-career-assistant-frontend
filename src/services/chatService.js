import api from "./api";

export const getConversations =
    async () => {

        const response =
            await api.get(
                "/api/chat/conversations"
            );

        return response.data;
    };

export const createConversation =
    async (conversationData) => {

        const response =
            await api.post(
                "/api/chat/conversation",
                conversationData
            );

        return response.data;
    };

export const sendMessage =
    async (messageData) => {

        const response =
            await api.post(
                "/api/chat/message",
                messageData
            );

        return response.data;
    };

export const getMessages =
    async (conversationId) => {

        const response =
            await api.get(
                `/api/chat/${conversationId}/messages`
            );

        return response.data;
    };