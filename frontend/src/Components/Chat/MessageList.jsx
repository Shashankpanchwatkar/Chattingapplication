import { useEffect, useRef } from "react";

function MessageList({
                         messages,
                         user,
                         deleteMessage
                     }) {
    const myId = localStorage.getItem("userId");
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages]);

    return (
        <div className="messages-container">

            {messages.length === 0 ? (

                <div className="no-messages">
                    No messages yet.
                    Say hello 👋
                </div>

            ) : (

                messages.map((msg, i) => {

                    const isMine =
                        msg.senderId === myId;

                    return (
                        <div
                            key={msg.id || i}
                            className={`message ${
                                isMine
                                    ? "mine"
                                    : "theirs"
                            }`}
                        >

                            <div className="message-sender">
                                {isMine
                                    ? "You"
                                    : user?.username}
                            </div>

                            <p className="message-text">
                                {msg.message}
                            </p>

                            {isMine && (
                                <button
                                    className="delete-button"
                                    onClick={() =>
                                        deleteMessage(msg.id)
                                    }
                                >
                                    Delete
                                </button>
                            )}

                        </div>
                    );
                })
            )}

            <div ref={bottomRef} />

        </div>
    );
}

export default MessageList;