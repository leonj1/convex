import "./App.css";
import MessageForm from "./components/MessageForm";
import MessageList from "./components/MessageList";
import MessageStats from "./components/MessageStats";
import { useMessages } from "./hooks/useMessages";

function App() {
  const { messages, messageCount, createMessage, updateMessage, deleteMessage } = useMessages();

  return (
    <div className="app">
      <header className="app-header">
        <h1>Convex Hello World</h1>
        <p>Real-time messaging powered by Convex</p>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="content-grid">
            <div className="messages-section">
              <h2>Messages</h2>
              <MessageList
                messages={messages}
                onEdit={updateMessage}
                onDelete={deleteMessage}
              />
              <MessageForm onSubmit={createMessage} />
            </div>

            <aside className="stats-section">
              <MessageStats messageCount={messageCount} />
            </aside>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with Convex + React + TypeScript</p>
      </footer>
    </div>
  );
}

export default App;