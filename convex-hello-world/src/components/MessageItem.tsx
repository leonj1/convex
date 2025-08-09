import { useState } from "react";
import type { Id } from "../../convex/_generated/dataModel";

interface Message {
  _id: Id<"messages">;
  author: string;
  content: string;
  timestamp: number;
  edited?: boolean;
  editedAt?: number;
}

interface MessageItemProps {
  message: Message;
  onEdit: (id: Id<"messages">, content: string) => void;
  onDelete: (id: Id<"messages">) => void;
}

export default function MessageItem({ message, onEdit, onDelete }: MessageItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(message.content);

  const handleSave = () => {
    if (editContent.trim() && editContent !== message.content) {
      onEdit(message._id, editContent);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditContent(message.content);
    setIsEditing(false);
  };

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="message-item">
      <div className="message-header">
        <span className="message-author">{message.author}</span>
        <span className="message-timestamp">
          {formatTimestamp(message.timestamp)}
          {message.edited && " (edited)"}
        </span>
      </div>
      
      {isEditing ? (
        <div className="message-edit">
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="edit-textarea"
            autoFocus
          />
          <div className="edit-actions">
            <button onClick={handleSave} className="btn btn-save">Save</button>
            <button onClick={handleCancel} className="btn btn-cancel">Cancel</button>
          </div>
        </div>
      ) : (
        <div className="message-content">
          <p>{message.content}</p>
          <div className="message-actions">
            <button onClick={() => setIsEditing(true)} className="btn btn-edit">
              Edit
            </button>
            <button onClick={() => onDelete(message._id)} className="btn btn-delete">
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}