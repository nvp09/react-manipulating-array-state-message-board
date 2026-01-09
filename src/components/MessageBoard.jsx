import { useState } from "react";

function MessageBoard() {
  const [message, setMessage] = useState([]);
  const [messageText, setMessageText] = useState("");

  const handleMessageChange = (e) => {
    setMessageText(e.target.value);
  };

  const addMessage = () => {
    if(!messageText.trim()) return;
    setMessage([...message, messageText]);
    setMessageText("");
  };

  const deleteMessage = (messageIndex) => {
    const newMessage = [...message];
    newMessage.splice(messageIndex, 1);
    setMessage(newMessage);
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
            onChange={handleMessageChange}
            value={messageText}
          />
        </label>
        <button
          className="submit-message-button"
          type="submit"
          onClick={addMessage}
        >
          Submit
        </button>
      </div>
      <div className="board">
        {message.map((item, index) => {
          return (
            <div className="message">
              <h1>Hello This is {item} message.</h1>
              <button
                className="delete-button"
                onClick={() => deleteMessage(index)}
              >
                x
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MessageBoard;
