import ChatWindow from "./components/chatWindow";
import NewChatButton from "./components/NewChatButton";


function App() {
  return (
    <div className="app-container">
      <div className="header">
        🤖 AI Support Assistant
        <div style={{ marginTop: "10px" }}>
          <NewChatButton />
        </div>
      </div>
      <ChatWindow />
    </div>
  );
}

export default App;