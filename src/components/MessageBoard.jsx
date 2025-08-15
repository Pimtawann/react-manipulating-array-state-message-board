import { useState } from "react";

export default function MessageBoard() {
  const [text, setText] = useState("");    
  const [messages, setMessages] = useState([]); 


  const handleSubmit = (e) => {
    e.preventDefault();
    if (text === "") return;                
    setMessages((prev) => [...prev, text]);
    setText("");                           
  };

  const handleDelete = (index) => {
    setMessages ((prev) => prev.filter ((_, i )=> i !== index));
  };




  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>

 
      <form className="message-input-container" onSubmit={handleSubmit}>
        <label htmlFor="message-text">
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={text}
            onChange={(e) => setText(e.target.value)}
            data-testid="message-input"
          />
        </label>
        <button type="submit" className="submit-message-button" data-testid="submit-btn">
          Submit
        </button>
      </form>

      <div className="board">
        {messages.map((m, i) => (
          <div className="message" key={i}>
            <h1>{m}</h1>
            <button
              type="button"                  
              className="delete-button"
              onClick={() => handleDelete(i)}
          
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}