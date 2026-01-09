import { useState } from "react";

function MessageBoard() {
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState([
    "Hello all ! This is first message.",
    "Hello all ! This is second message.",
    "Hello all ! This is third message."
  ]);

  const handleSubmit = () => {
    if (messageText === "") return;
    setMessages([...messages, messageText]);
    setMessageText("");
  };

  const handleDelete = (deleteIndex) => {
    const newMessages = messages.filter(
      (_, index) => index !== deleteIndex
    );
    setMessages(newMessages);
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>

      <div className="message-input-container">
        <input
          type="text"
          placeholder="Enter message here"
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
        />
        <button
          className="submit-message-button"
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>

      <div className="board">
        {messages.map((message, index) => (
          <div className="message" key={index}>
            <h1>{message}</h1>
            <button
              className="delete-button"
              onClick={() => handleDelete(index)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;