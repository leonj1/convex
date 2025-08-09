import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";

export function useMessages() {
  const messages = useQuery(api.messages.getMessages as any) ?? [];
  const messageCount = useQuery(api.messages.getMessageCount as any) ?? 0;
  
  const createMessage = useMutation(api.messages.createMessage as any);
  const updateMessage = useMutation(api.messages.updateMessage as any);
  const deleteMessage = useMutation(api.messages.deleteMessage as any);

  const handleCreateMessage = async (author: string, content: string) => {
    await createMessage({ author, content });
  };

  const handleUpdateMessage = async (id: Id<"messages">, content: string) => {
    await updateMessage({ id, content });
  };

  const handleDeleteMessage = async (id: Id<"messages">) => {
    await deleteMessage({ id });
  };

  return {
    messages,
    messageCount,
    createMessage: handleCreateMessage,
    updateMessage: handleUpdateMessage,
    deleteMessage: handleDeleteMessage,
  };
}