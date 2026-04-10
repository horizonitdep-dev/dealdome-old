import { axiosInstance } from "@/services/api-client";
import {
  AdminChatSession,
  AdminChatMessage,
  CreateChatSessionDto,
  AcceptChatSessionDto,
  CloseChatSessionDto,
  SendChatMessageDto,
  AdminChatSessionsResponse,
  AdminChatMessagesResponse,
} from "@/interfaces/chat-support";
import { chatSupportQueries } from "@/react-queries/support";

// Create a new chat session
export const createChatSession = async (
  data: CreateChatSessionDto
): Promise<AdminChatSession> => {
  const response = await axiosInstance.post(
    chatSupportQueries.createChatSession.endpoint,
    data
  );
  return response.data.data;
};

// Accept a chat session
export const acceptChatSession = async (
  data: AcceptChatSessionDto
): Promise<AdminChatSession> => {
  const response = await axiosInstance.put(
    chatSupportQueries.acceptChatSession.endpoint,
    data
  );
  return response.data.data;
};

// Close a chat session
export const closeChatSession = async (
  data: CloseChatSessionDto
): Promise<AdminChatSession> => {
  const response = await axiosInstance.put(
    chatSupportQueries.closeChatSession.endpoint,
    data
  );
  return response.data.data;
};

// Get chat sessions for a user
export const getChatSessionsForUser = async (
  userId: string
): Promise<AdminChatSessionsResponse> => {
  const response = await axiosInstance.get(
    chatSupportQueries.getChatSessionsForUser.endpoint.replace(
      ":userId",
      userId
    )
  );
  return response.data;
};

// Get pending chat sessions
export const getPendingChatSessions =
  async (): Promise<AdminChatSessionsResponse> => {
    const response = await axiosInstance.get(
      chatSupportQueries.getPendingChatSessions.endpoint
    );
    return response.data;
  };

// Get active chat sessions for an admin
export const getActiveChatSessionsForAdmin = async (
  adminId: string
): Promise<AdminChatSessionsResponse> => {
  const response = await axiosInstance.get(
    chatSupportQueries.getActiveChatSessionsForAdmin.endpoint.replace(
      ":adminId",
      adminId
    )
  );
  return response.data;
};

// Send a chat message
export const sendChatMessage = async (
  data: SendChatMessageDto
): Promise<AdminChatMessage> => {
  const response = await axiosInstance.post(
    chatSupportQueries.sendChatMessage.endpoint,
    data
  );
  return response.data.data;
};

// Get chat messages for a session
export const getChatMessages = async (
  sessionId: string
): Promise<AdminChatMessagesResponse> => {
  const response = await axiosInstance.get(
    chatSupportQueries.getChatMessages.endpoint.replace(":sessionId", sessionId)
  );
  return response.data;
};

// Mark messages as read
export const markMessagesAsRead = async (
  sessionId: string,
  recipientId: string
): Promise<void> => {
  await axiosInstance.put(
    chatSupportQueries.markMessagesAsRead.endpoint
      .replace(":sessionId", sessionId)
      .replace(":recipientId", recipientId)
  );
};
