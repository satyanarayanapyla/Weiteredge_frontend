import { createNewSession } from "../utils/session";

function NewChatButton() {
  const handleNewChat = () => {
    createNewSession();
    window.location.reload();
  };

  return <button onClick={handleNewChat} className="new-chat-button">New Chat</button>;
}

export default NewChatButton;