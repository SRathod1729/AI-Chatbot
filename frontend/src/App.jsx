import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";
import { FiSend } from "react-icons/fi"; // paper plane icon

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

function App() {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { sender: "ADMIN", text: "Welcome to i-Chat!", time: "6:01 am" },
    { sender: "ADMIN", text: "Yash has joined the chat", time: "6:01 am" },
    { sender: "Vishal", text: "Hii, Good Morning", time: "6:02 am" },
    { sender: "Yash", text: "Good Morning..!", time: "6:02 am" },
  ]);

  const handleSend = () => {
    if (message.trim() === "") return;

    const newMsg = {
      sender: "You",
      text: message,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setChatHistory([...chatHistory, newMsg]);
    setMessage("");
  };

  return (
    <div className="chat-app">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">?? i-Chat</h2>
        <div className="room">
          <p>
            <b>??? Room Name:</b>
          </p>
          <div className="room-name">JavaScript</div>
        </div>
        <div className="users">
          <p>
            <b>?? Users</b>
          </p>
          <ul>
            <li>Vishal</li>
            <li>Yash</li>
          </ul>
        </div>
      </div>

      {/* Chat area */}
      <div className="chat-section">
        <div className="chat-header">
          <button className="leave-btn">Leave Room</button>
        </div>

        <div className="chat-box">
          {chatHistory.map((msg, index) => (
            <div key={index} className="chat-message">
              <span className="sender">{msg.sender}</span>{" "}
              <span className="time">{msg.time}</span>
              <div className="message">{msg.text}</div>
            </div>
          ))}
        </div>

        <div className="chat-input">
          <input
            type="text"
            value={message}
            placeholder="Enter Message"
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button className="send-btn" onClick={handleSend}>
            <FiSend size={18} /> <span>Send</span>
          </button>
        </div>

        <p className="footer">©copyright 2025 i-Chat</p>
      </div>
    </div>
  );
}

export default App;
