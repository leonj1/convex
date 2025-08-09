interface MessageStatsProps {
  messageCount: number;
}

export default function MessageStats({ messageCount }: MessageStatsProps) {
  return (
    <div className="message-stats">
      <h3>Statistics</h3>
      <div className="stat-item">
        <span className="stat-label">Total Messages:</span>
        <span className="stat-value">{messageCount}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Status:</span>
        <span className="stat-value status-online">Online</span>
      </div>
    </div>
  );
}