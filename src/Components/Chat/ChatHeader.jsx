function ChatHeader({
                        currentUser,
                        username,
                        profilePicture,
                        onEditProfile,
                        onLogout
                    }) {
    return (
        <div className="sidebar-header">

            <h2>Chat</h2>

            <div className="header-right">

                <button
                    type="button"
                    className="my-profile"
                    title="Edit profile"
                    onClick={onEditProfile}
                >

                    <div className="my-profile-avatar">

                        {profilePicture || currentUser?.profilePicture ? (

                            <img
                                src={profilePicture || currentUser?.profilePicture}
                                alt={currentUser?.username || username}
                            />

                        ) : (

                            currentUser?.username
                                ?.charAt(0)
                                .toUpperCase()

                        )}

                    </div>

                    <span>
                        {currentUser?.username || username}
                    </span>

                </button>


                <button
                    className="logout-button"
                    onClick={onLogout}
                >
                    Logout
                </button>

            </div>

        </div>
    );
}


export default ChatHeader;
