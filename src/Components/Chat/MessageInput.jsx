function MessageInput({
                          text,
                          setText,
                          send
                      }) {

    return (
        <div className="message-input-area">

            <input
                className="message-input"
                placeholder="Message..."
                value={text}
                onChange={(e) =>
                    setText(e.target.value)
                }
                onKeyDown={(e) => {

                    if (e.key === "Enter") {
                        send();
                    }

                }}
            />

            <button
                className="send-button"
                onClick={send}
            >
                ➤
            </button>

        </div>
    );
}

export default MessageInput;