import {
    useCallback,
    useEffect,
    useRef,
    useState
} from "react";

import { Client } from "@stomp/stompjs";

import {
    getUserById,
    getConversations,
    createConversation,
    deleteMessage as deleteMessageAPI
} from "./ChatService";


const WS_URL = "wss://chat.shashank.cyou/chat";


function useChat() {

    const [searchId, setSearchId] = useState("");
    const [user, setUser] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);
    const [conversations, setConversations] = useState([]);
    const [conversationId, setConversationId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");

    const client = useRef(null);
    const conversationIdRef = useRef(null);


    // ==========================
    // LOAD CONVERSATIONS
    // ==========================

    const loadConversations = useCallback(async () => {

        const myId = localStorage.getItem("userId");

        if (!myId) return;

        try {

            const data = await getConversations(myId);

            const conversationData =
                await Promise.all(
                    data.map(async conversation => {

                        const otherUserId =
                            conversation.participants.find(
                                id => id !== myId
                            );

                        const otherUser =
                            await getUserById(otherUserId);

                        return {
                            conversation,
                            otherUser
                        };
                    })
                );

            setConversations(
                conversationData.filter(
                    item => item.otherUser
                )
            );

        } catch (error) {

            console.error(
                "Error loading conversations:",
                error
            );
        }

    }, []);


    // ==========================
    // LOAD CURRENT USER
    // ==========================

    useEffect(() => {

        const loadMyProfile = async () => {

            const myId =
                localStorage.getItem("userId");

            if (!myId) return;

            try {

                const data =
                    await getUserById(myId);

                setCurrentUser(data);

            } catch (error) {

                console.error(
                    "Error loading my profile:",
                    error
                );
            }
        };

        loadMyProfile();

    }, []);


    // ==========================
    // WEBSOCKET
    // ==========================

    useEffect(() => {

        const token =
            localStorage.getItem("token");

        const stomp =
            new Client({

                brokerURL: WS_URL,

                connectHeaders: {
                    Authorization:
                        `Bearer ${token}`
                },

                reconnectDelay: 5000,

                onConnect: () => {

                    console.log(
                        "WebSocket connected"
                    );

                    stomp.subscribe(
                        "/topic/messages",
                        async msg => {

                            const conversation =
                                JSON.parse(msg.body);

                            if (
                                conversation.id ===
                                conversationIdRef.current
                            ) {

                                setMessages(
                                    conversation.messages || []
                                );
                            }

                            await loadConversations();
                        }
                    );

                    stomp.subscribe(
                        "/topic/presence",
                        message => {
                            const presence = JSON.parse(message.body);

                            setUser(previous =>
                                previous?.id === presence.userId
                                    ? {
                                        ...previous,
                                        online: presence.online === true
                                    }
                                    : previous
                            );

                            setCurrentUser(previous =>
                                previous?.id === presence.userId
                                    ? {
                                        ...previous,
                                        online: presence.online === true
                                    }
                                    : previous
                            );

                            setConversations(previous =>
                                previous.map(item =>
                                    item.otherUser.id === presence.userId
                                        ? {
                                            ...item,
                                            otherUser: {
                                                ...item.otherUser,
                                                online: presence.online === true
                                            }
                                        }
                                        : item
                                )
                            );
                        }
                    );
                },

                onStompError: frame => {

                    console.error(
                        "STOMP error:",
                        frame.headers["message"]
                    );
                },

                onWebSocketError: error => {

                    console.error(
                        "WebSocket error:",
                        error
                    );
                }
            });

        stomp.activate();

        client.current = stomp;

        loadConversations();

        return () => {
            stomp.deactivate();
        };

    }, [loadConversations]);


    // ==========================
    // SEARCH USER
    // ==========================

    const findUser = async () => {

        if (!searchId.trim()) {

            alert("Enter user ID");

            return;
        }

        try {

            const data =
                await getUserById(searchId.trim());

            if (!data) {

                alert("User not found");

                return;
            }

            setUser(data);
            await startChat(data);

        } catch (error) {

            console.error(error);

            alert(
                "Cannot connect to server"
            );
        }
    };


    // ==========================
    // START CHAT
    // ==========================

    const startChat = async (targetUser = user) => {

        const myId =
            localStorage.getItem("userId");

        if (!targetUser) return;

        if (myId === targetUser.id) {

            alert(
                "You cannot chat with yourself"
            );

            return;
        }

        try {

            const conversation =
                await createConversation(
                    myId,
                    targetUser.id
                );

            setConversationId(
                conversation.id
            );

            conversationIdRef.current =
                conversation.id;

            setMessages(
                conversation.messages || []
            );

            setConversations(previous => {

                const exists =
                    previous.some(
                        item =>
                            item.conversation.id ===
                            conversation.id
                    );

                if (exists) {
                    return previous;
                }

                return [
                    {
                        conversation,
                        otherUser: targetUser
                    },
                    ...previous
                ];
            });

            setSearchId("");
            setUser(targetUser);

        } catch (error) {

            console.error(error);

            alert(
                "Cannot connect to server"
            );
        }
    };


    // ==========================
    // OPEN CONVERSATION
    // ==========================

    const openConversation = (
        conversation,
        otherUser
    ) => {

        setConversationId(
            conversation.id
        );

        conversationIdRef.current =
            conversation.id;

        setUser(otherUser);

        setMessages(
            conversation.messages || []
        );
    };

    const closeConversation = () => {
        setConversationId(null);
        conversationIdRef.current = null;
        setMessages([]);
        setUser(null);
    };


    // ==========================
    // DELETE MESSAGE
    // ==========================

    const deleteMessage = async messageId => {

        if (!conversationId || !messageId) {
            return;
        }

        try {

            const conversation =
                await deleteMessageAPI(
                    conversationId,
                    messageId
                );

            setMessages(
                conversation.messages || []
            );

            setConversations(previous =>
                previous.map(item => {

                    if (
                        item.conversation.id ===
                        conversation.id
                    ) {

                        return {
                            ...item,
                            conversation
                        };
                    }

                    return item;
                })
            );

        } catch (error) {

            console.error(error);

            alert(
                "Cannot connect to server"
            );
        }
    };


    // ==========================
    // SEND MESSAGE
    // ==========================

    const send = () => {

        if (
            !conversationId ||
            !text.trim()
        ) {
            return;
        }

        if (
            !client.current ||
            !client.current.connected
        ) {

            alert(
                "WebSocket is not connected"
            );

            return;
        }

        client.current.publish({

            destination:
                "/app/chat.send",

            body:
                JSON.stringify({

                    conversationId,

                    senderId:
                        localStorage.getItem(
                            "userId"
                        ),

                    message:
                        text.trim()
                })
        });

        setText("");
    };


    // ==========================
    // LAST MESSAGE
    // ==========================

    const getLastMessage = conversation => {

        if (
            !conversation.messages ||
            conversation.messages.length === 0
        ) {
            return "No messages yet";
        }

        return conversation.messages[
        conversation.messages.length - 1
            ].message;
    };


    // ==========================
    // RETURN EVERYTHING
    // ==========================

    return {
        searchId,
        setSearchId,

        user,
        setUser,

        currentUser,

        conversations,
        conversationId,
        messages,

        text,
        setText,

        findUser,
        startChat,
        openConversation,
        closeConversation,
        deleteMessage,
        send,
        getLastMessage
    };
}


export default useChat;
