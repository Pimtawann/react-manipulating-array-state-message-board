import { useState } from "react";

function MessageBoard() {
  const [messageText, setMessageText] = useState("")
  const [messages, setMessages] = useState([])

  const handleAddMessage = (event) => {
    event.preventDefault();
    const newMessage = [...messages]
    newMessage.push(messageText)
    setMessages(newMessage)
  }

  function handleDeleteMessage (messageIndex){
    const newMessage = messages.filter((message, index) => index !== messageIndex);
    setMessages(newMessage)
  }

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <form class="message-input-container" onSubmit={handleAddMessage}>
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={messageText}
            onChange={(event) => setMessageText(event.target.value)}
          />
        </label>
        <button className="submit-message-button" type="submit">Submit</button>
      </form>
      <div class="board">
        {messages.map((messages, index)=>(
        <div className="message" key={index}>
          <h1>{messages}</h1>
          <button className="delete-button" onClick={()=>{handleDeleteMessage(index)}}>x</button>
        </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
