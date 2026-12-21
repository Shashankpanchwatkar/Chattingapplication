import { useState } from "react";
import Login from "./Components/Login/Login";
import Chat from "./Components/Chat/Chat";
import Profile from "./Components/Profile/ProfileSetup";

function App() {

  const [loggedIn, setLoggedIn] = useState(
      !!localStorage.getItem("token")
  );

  const [profileSetup, setProfileSetup] = useState(
      !localStorage.getItem("profileCompleted")
  );

  const [username, setUsername] = useState(
      localStorage.getItem("username") || ""
  );

  const [userId, setUserId] = useState(
      localStorage.getItem("userId") || ""
  );

  const [profilePicture, setProfilePicture] = useState(
      localStorage.getItem("profilePicture") || ""
  );

  const login = (username, userId) => {

    setUsername(username);
    setUserId(userId);

    localStorage.setItem("username", username);
    localStorage.setItem("userId", userId);

    setLoggedIn(true);
    setProfileSetup(true);
  };

  const completeProfile = (profile = {}) => {

    if (profile.preview) {
      localStorage.setItem("profilePicture", profile.preview);
      setProfilePicture(profile.preview);
    }

    localStorage.setItem(
        "profileCompleted",
        "true"
    );

    setProfileSetup(false);
  };

  const logout = () => {

    localStorage.clear();

    setLoggedIn(false);
    setProfileSetup(false);
    setUsername("");
    setUserId("");
    setProfilePicture("");
  };

  if (!loggedIn) {
    return <Login onLogin={login} />;
  }

  if (profileSetup) {
    return (
        <Profile
            username={username}
            userId={userId}
            initialProfilePicture={profilePicture}
            onContinue={completeProfile}
        />
    );
  }

  return (
      <Chat
          username={username}
          profilePicture={profilePicture}
          onEditProfile={() => setProfileSetup(true)}
          onLogout={logout}
      />
  );
}

export default App;
