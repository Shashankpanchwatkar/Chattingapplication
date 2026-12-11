import React, { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [activeField, setActiveField] = useState("");

    const [isSignup, setIsSignup] = useState(false);
    const [loading, setLoading] = useState(false);

    const API_BASE_URL = "/api";

    const login = async () => {
        setLoading(true);

        try {
            const cleanUsername = username.trim();

            const res = await fetch(
                `${API_BASE_URL}/auth/signin`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "ngrok-skip-browser-warning": "true"
                    },
                    body: JSON.stringify({
                        username: cleanUsername,
                        password
                    })
                }
            );

            if (!res.ok) {
                alert("Invalid login credentials");
                return;
            }

            const token = await res.text();

            const userRes = await fetch(
                `${API_BASE_URL}/users/get-user-by-username/${encodeURIComponent(cleanUsername)}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "ngrok-skip-browser-warning": "true"
                    }
                }
            );

            if (!userRes.ok) {
                console.log("User request failed:", userRes.status);
                alert("Could not get user information");
                return;
            }

            const user = await userRes.json();

            localStorage.setItem("token", token);
            localStorage.setItem("username", user.username);
            localStorage.setItem("userId", user.id);

            onLogin(user.username, user.id);

        } catch (error) {
            console.error(error);
            alert("Cannot connect to server");
        } finally {
            setLoading(false);
        }
    };

    const signup = async () => {
        setLoading(true);

        try {
            const res = await fetch(
                `${API_BASE_URL}/auth/signup`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "ngrok-skip-browser-warning": "true"
                    },
                    body: JSON.stringify({
                        username,
                        password,
                        email
                    })
                }
            );

            if (!res.ok) {
                const message = await res.text();
                alert(message || "Signup failed");
                return;
            }

            alert("Signup successful! Please login.");

            setIsSignup(false);
            setUsername("");
            setPassword("");
            setEmail("");

        } catch (error) {
            console.error(error);
            alert("Cannot connect to server");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isSignup) {
            if (!username || !password || !email) {
                alert(
                    "Please enter username, email and password"
                );
                return;
            }

            signup();

        } else {
            if (!username || !password) {
                alert(
                    "Please enter username and password"
                );
                return;
            }

            login();
        }
    };

    return (
        <div className="login-page">

            <div className="sakura-petals" aria-hidden="true">
                {Array.from({ length: 12 }, (_, index) => (
                    <span className={`sakura-petal petal-${index + 1}`} key={index} />
                ))}
            </div>

            <div className="login-card">

                <div className="header-section">

                    <h1 className="app-title">
                        Private chat
                    </h1>

                    <p className="app-subtitle">
                        Between your couple
                    </p>

                    <div
                        className={`illustration-box ${activeField ? "is-active" : ""} ${activeField === "username" ? "is-watching" : ""} ${activeField === "password" ? "is-hiding" : ""}`}
                        aria-label={activeField === "password" ? "A character covering their eyes" : "A friendly character"}
                    >

                        <svg
                            width="80"
                            height="80"
                            viewBox="0 0 100 100"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path className="character-body" d="M28 90c1-20 12-31 22-31s21 11 22 31" fill="#6b5ce7" />
                            <circle cx="50" cy="42" r="24" fill="#f5bd91" />
                            <path d="M26 40c0-19 11-29 25-29 15 0 24 11 23 30-7-7-15-10-24-10-9 0-17 3-24 9Z" fill="#382d68" />
                            <circle className="character-eye character-eye-left" cx="41" cy="43" r="3.2" fill="#30284d" />
                            <circle className="character-eye character-eye-right" cx="59" cy="43" r="3.2" fill="#30284d" />
                            <path className="character-smile" d="M43 53c4 4 10 4 14 0" fill="none" stroke="#a65357" strokeWidth="2.4" strokeLinecap="round" />
                            <g className="character-hand character-hand-left">
                                <path d="M24 76c4-11 10-18 17-22l8 8c-7 4-11 10-14 18" fill="#f5bd91" />
                                <circle cx="45" cy="58" r="6" fill="#f5bd91" />
                            </g>
                            <g className="character-hand character-hand-right">
                                <path d="M76 76c-4-11-10-18-17-22l-8 8c7 4 11 10 14 18" fill="#f5bd91" />
                                <circle cx="55" cy="58" r="6" fill="#f5bd91" />
                            </g>
                        </svg>

                    </div>

                </div>

                <div className="form-card">

                    <h2 className="welcome-title">
                        {isSignup
                            ? "Create Account"
                            : "Welcome"}
                    </h2>

                    <p className="welcome-subtitle">
                        {isSignup
                            ? "Sign up to get started"
                            : "Login to continue"}
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="auth-form"
                    >

                        <input
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) =>
                                setUsername(e.target.value)
                            }
                            onFocus={() => setActiveField("username")}
                            onBlur={() => setActiveField("")}
                            className="form-input"
                            disabled={loading}
                        />

                        {isSignup && (
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                onFocus={() => setActiveField("email")}
                                onBlur={() => setActiveField("")}
                                className="form-input"
                                disabled={loading}
                            />
                        )}

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            onFocus={() => setActiveField("password")}
                            onBlur={() => setActiveField("")}
                            className="form-input"
                            disabled={loading}
                        />

                        <button
                            type="submit"
                            className="submit-btn"
                            disabled={loading}
                        >
                            {loading
                                ? "PROCESSING..."
                                : isSignup
                                    ? "SIGNUP"
                                    : "LOGIN"}
                        </button>

                    </form>

                    <div className="toggle-box">

                        {isSignup ? (

                            <p>
                                Already have an account?{" "}

                                <button
                                    type="button"
                                    className="toggle-btn"
                                    onClick={() => {
                                        setIsSignup(false);
                                        setPassword("");
                                    }}
                                >
                                    Login
                                </button>
                            </p>

                        ) : (

                            <p>
                                Don't have an account?{" "}

                                <button
                                    type="button"
                                    className="toggle-btn"
                                    onClick={() => {
                                        setIsSignup(true);
                                        setPassword("");
                                    }}
                                >
                                    Signup
                                </button>
                            </p>

                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;
