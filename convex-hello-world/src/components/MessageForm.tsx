import { useState } from "react";

interface MessageFormProps {
  onSubmit: (author: string, content: string) => void;
}

export default function MessageForm({ onSubmit }: MessageFormProps) {
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!author.trim() || !content.trim()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(author, content);
      setContent("");
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="message-form">
      <div className="form-group">
        <input
          type="text"
          placeholder="Your name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="form-input"
          required
        />
      </div>
      
      <div className="form-group">
        <textarea
          placeholder="Type your message..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="form-textarea"
          rows={3}
          required
        />
      </div>
      
      <button 
        type="submit" 
        className="btn btn-primary"
        disabled={isSubmitting || !author.trim() || !content.trim()}
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}