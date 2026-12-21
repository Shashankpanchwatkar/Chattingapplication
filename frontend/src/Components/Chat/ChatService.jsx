const API_BASE_URL = "/api";

const getHeaders = () => {

    const token =
        localStorage.getItem("token");

    return {
        Authorization: `Bearer ${token}`,
        "ngrok-skip-browser-warning": "true"
    };
};

export async function getUserById(id) {

    try {

        const res = await fetch(
            `${API_BASE_URL}/users/get-user/${id}`,
            {
                headers: getHeaders()
            }
        );

        if (!res.ok) {
            return null;
        }

        return await res.json();

    } catch (error) {

        console.error(
            "Error loading user:",
            error
        );

        return null;
    }
}

export async function getConversations(userId) {

    const res = await fetch(
        `${API_BASE_URL}/conversation/my-conversations/${userId}`,
        {
            headers: getHeaders()
        }
    );

    if (!res.ok) {
        throw new Error(
            "Could not load conversations"
        );
    }

    return await res.json();
}

export async function createConversation(
    user1Id,
    user2Id
) {

    const res = await fetch(
        `${API_BASE_URL}/conversation/get-or-create`,
        {
            method: "POST",

            headers: {
                "Content-Type":
                    "application/json",
                ...getHeaders()
            },

            body: JSON.stringify({
                user1Id,
                user2Id
            })
        }
    );

    if (!res.ok) {
        throw new Error(
            "Could not start conversation"
        );
    }

    return await res.json();
}

export async function deleteMessage(
    conversationId,
    messageId
) {

    const res = await fetch(
        `${API_BASE_URL}/conversation/delete-message/${conversationId}/${messageId}`,
        {
            method: "DELETE",
            headers: getHeaders()
        }
    );

    if (!res.ok) {
        throw new Error(
            "Failed to delete message"
        );
    }

    return await res.json();
}