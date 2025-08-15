import { useState } from "react";

function MessageBoard() {
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSubmit = () => {
    if (messageText.trim()) {
      const newMessage = messageText;
      setMessages([...messages, newMessage]);
      setMessageText("");
    }
  };

  const handleDelete = (index) => {
    const newMessages = messages.filter((_, i) => i !== index);
    setMessages(newMessages);
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={handleSubmit}>Submit</button>
      </div>
      <div className="board">
        {messages.map((message, index) => (
          <div className="message" key={index}>
            <h1>{message}</h1>
            <button className="delete-button" onClick={() => handleDelete(index)}>x</button>
          </div>
        ))}
      </div> 
    </div>
  );
}

export default MessageBoard;
