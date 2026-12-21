import "./Chat.css";

import ChatHeader from "./ChatHeader";
import ConversationList from "./ConversationList";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

import useChat from "./useChat";


function Chat({
    username,
    profilePicture,
    onEditProfile,
    onLogout
}) {

    const {
        searchId,
        setSearchId,

        user,
        currentUser,

        conversations,
        conversationId,
        messages,

        text,
        setText,

        findUser,
        openConversation,
        closeConversation,
        deleteMessage,
        send,
        getLastMessage

    } = useChat();

    const isUserOnline =
        user?.online === true ||
        user?.isOnline === true;


    const logout = () => {
        localStorage.clear();
        onLogout();
    };


    return (
        <div className="chat-app">

            <div className={`chat-container ${conversationId ? "conversation-open" : ""}`}>


                {/* SIDEBAR */}

                <aside className="chat-sidebar">

                    <ChatHeader
                        currentUser={currentUser}
                        username={username}
                        profilePicture={profilePicture}
                        onEditProfile={onEditProfile}
                        onLogout={logout}
                    />


                    {/* SEARCH */}

                    <div className="user-search">

                        <div className="search-box">

                            <input
                                placeholder="Search user ID..."
                                value={searchId}
                                onChange={e =>
                                    setSearchId(e.target.value)
                                }
                                onKeyDown={e => {
                                    if (e.key === "Enter") {
                                        findUser();
                                    }
                                }}
                            />

                            <button onClick={findUser}>
                                🔍
                            </button>

                        </div>

                    </div>


                    {/* SEARCH RESULT */}

                    {user && !conversationId && (

                        <div className="search-result">

                            <div className="avatar">

                                {user.profilePicture ? (

                                    <img
                                        src={user.profilePicture}
                                        alt={user.username}
                                    />

                                ) : (

                                    user.username
                                        ?.charAt(0)
                                        .toUpperCase()

                                )}

                            </div>


                            <div>

                                <h3>
                                    {user.username}
                                </h3>

                                <p>
                                    {user.email}
                                </p>

                            </div>

                        </div>

                    )}


                    {/* CONVERSATIONS */}

                    <ConversationList
                        conversations={conversations}
                        conversationId={conversationId}
                        openConversation={openConversation}
                        getLastMessage={getLastMessage}
                    />

                </aside>


                {/* CHAT AREA */}

                <main className="chat-main">

                    {!conversationId ? (

                        <div className="empty-chat">

                            <div>

                                <h2>
                                    Welcome, {username}
                                </h2>

                                <p>
                                    Select a conversation
                                    to start chatting.
                                </p>

                            </div>

                        </div>

                    ) : (

                        <>

                            {/* CHAT HEADER */}

                            <div className="chat-header">

                                <button
                                    type="button"
                                    className="mobile-back-button"
                                    onClick={closeConversation}
                                    aria-label="Back to conversations"
                                >
                                    ‹
                                </button>

                                <div className="avatar">

                                    {user?.profilePicture ? (

                                        <img
                                            src={user.profilePicture}
                                            alt={user.username}
                                        />

                                    ) : (

                                        user?.username
                                            ?.charAt(0)
                                            .toUpperCase()

                                    )}

                                </div>


                                <div>

                                    <h3>
                                        {user?.username}
                                    </h3>

                                    <p className={`presence-status ${isUserOnline ? "is-online" : "is-offline"}`}>
                                        <span aria-hidden="true" />
                                        {isUserOnline ? "Online" : "Offline"}
                                    </p>

                                </div>

                            </div>


                            {/* MESSAGES */}

                            <MessageList
                                messages={messages}
                                user={user}
                                deleteMessage={deleteMessage}
                            />


                            {/* MESSAGE INPUT */}

                            <MessageInput
                                text={text}
                                setText={setText}
                                send={send}
                            />

                        </>

                    )}

                </main>

            </div>

        </div>
    );
}


export default Chat;
