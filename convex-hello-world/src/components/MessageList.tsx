import type { Id } from "../../convex/_generated/dataModel";
import MessageItem from "./MessageItem";

interface Message {
  _id: Id<"messages">;
  author: string;
  content: string;
  timestamp: number;
  edited?: boolean;
  editedAt?: number;
}

interface MessageListProps {
  messages: Message[];
  onEdit: (id: Id<"messages">, content: string) => void;
  onDelete: (id: Id<"messages">) => void;
}

export default function MessageList({ messages, onEdit, onDelete }: MessageListProps) {
  if (messages.length === 0) {
    return (
      <div className="message-list empty">
        <p>No messages yet. Be the first to say hello!</p>
      </div>
    );
  }

  return (
    <div className="message-list">
      {messages.map((message) => (
        <MessageItem
          key={message._id}
          message={message}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}