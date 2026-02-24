function MessageBubble({ role, content, timestamp }) {
  return (
    <div className={`message ${role}`}>
      <div>{content}</div>
      <div className="timestamp">
        {new Date(timestamp).toLocaleTimeString()}
      </div>
    </div>
  );
}

export default MessageBubble;