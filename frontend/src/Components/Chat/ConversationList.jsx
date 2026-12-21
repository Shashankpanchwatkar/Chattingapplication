function ConversationList({
                              conversations,
                              conversationId,
                              openConversation,
                              getLastMessage
                          }) {

    return (
        <div className="conversation-list">

            {conversations.length === 0 ? (

                <div className="no-conversations">
                    No conversations yet.
                </div>

            ) : (

                conversations.map(item => {

                    const conversation =
                        item.conversation;

                    const otherUser =
                        item.otherUser;

                    return (
                        <div
                            key={conversation.id}
                            className={`conversation-item ${
                                conversationId === conversation.id
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                openConversation(
                                    conversation,
                                    otherUser
                                )
                            }
                        >

                            <div className="avatar">
                                {otherUser.profilePicture ? (
                                    <img
                                        src={otherUser.profilePicture}
                                        alt={otherUser.username}
                                    />
                                ) : (
                                    otherUser.username
                                        ?.charAt(0)
                                        .toUpperCase()
                                )}
                            </div>

                            <div className="conversation-info">

                                <h4>
                                    {otherUser.username}
                                </h4>

                                <p>
                                    {getLastMessage(
                                        conversation
                                    )}
                                </p>

                            </div>

                        </div>
                    );
                })
            )}

        </div>
    );
}

export default ConversationList;