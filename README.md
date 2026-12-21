Real-Time Chatting Application

A full-stack one-to-one real-time messaging application built with React, Spring Boot 4 (Java 21), WebSocket / STOMP, Spring Security (OAuth2 Resource Server JWT), and MongoDB.

Features
User signup & signin with BCrypt password hashing
JWT (HS256) stateless authentication (1h expiry) for protected REST endpoints
One-to-one conversations persisted in MongoDB (get-or-create & list user conversations)
Real-time messaging via WebSocket + STOMP (/chat endpoint, /app/chat.send → /topic/messages)
Message history stored inside conversation documents
Message deletion via REST API (updates conversation state in the UI)
User lookup by ID (GET /users/get-user/{id}) and username (GET /users/get-user-by-username/{username})
Profile setup screen (client-side avatar preview stored in localStorage) and responsive chat UI
Spring Boot Actuator included for health/operational endpoints
Tech Stack
Layer	Technology
Frontend	React 19 (react-scripts 5.0.1), @stomp/stompjs 7.3.0, Ant Design (antd 6), Custom CSS
Backend	Java 21, Spring Boot 4.1.1, Spring WebMVC, Spring WebSocket (STOMP), Spring Security, OAuth2 Resource Server (JWT), Validation, Actuator, Lombok
Database	MongoDB (Spring Data MongoDB)
Build & Deploy	Maven Wrapper (mvnw / mvnw.cmd), npm, Vercel rewrite config (frontend/Vercel.json)
System Architecture

System Architecture Diagram

View editable Mermaid source
Request & Messaging Flow
Database Schema (MongoDB)
Project Structure
text
ChattingApp/
├── backend/                          # Active Spring Boot backend (port 8081)
│   ├── pom.xml
│   ├── mvnw / mvnw.cmd
│   └── src/main/
│       ├── java/com/example/ChattingApp/
│       │   ├── ChattingApplication.java
│       │   ├── Config/
│       │   │   ├── SecurityConfig.java       # CORS, JWT encoder/decoder, filter chain
│       │   │   └── WebsocketConfig.java      # STOMP endpoint /chat, /app, /topic
│       │   ├── Controller/
│       │   │   ├── AuthController.java       # /auth/signup, /auth/signin
│       │   │   ├── ChatController.java       # STOMP /chat.send, /chat.history
│       │   │   ├── ConversationController.java
│       │   │   └── UserController.java
│       │   ├── Dto/                          # Request/response Java records
│       │   ├── Entities/                     # User, Conversation, Message, Contacts
│       │   ├── Repository/                   # UserRepository, ConversationRepository
│       │   └── Service/                      # AuthService, ConversationService, UserService
│       └── resources/
│           └── application.yaml              # MongoDB URI, port 8081, JWT secret, CORS
│
├── frontend/                         # React 19 frontend (port 3000)
│   ├── package.json
│   ├── Vercel.json                   # Production /api rewrite rule
│   ├── public/
│   └── src/
│       ├── App.js                    # Auth/profile/chat view switching via localStorage
│       └── Components/
│           ├── Login/                # Login & signup form with animated SVG character
│           ├── Profile/              # Profile setup screen (avatar preview & user ID)
│           └── Chat/                 # Chat, ChatHeader, ConversationList, MessageList,
│                                     # MessageInput, ChatService, useChat hook
├── docs/
│   ├── architecture.svg              # Vector system architecture diagram
│   └── architecture.png              # Rendered PNG architecture diagram
└── README.md
API & WebSocket Reference
REST Endpoints
Method	Path	Auth	Description
POST	/auth/signup	Public	Register a new user (username, email, password).
POST	/auth/signin	Public	Authenticate and receive a raw HS256 JWT string (1h expiry).
GET	/users/get-user/{id}	Bearer JWT	Fetch user profile (id, username, email, profilePicture).
GET	/users/get-user-by-username/{username}	Bearer JWT	Fetch user profile by username.
PUT	/users/update-user/{id}	Bearer JWT	Update a user document by ID.
DELETE	/users/delete-user/{id}	Bearer JWT	Delete a user by ID (204 No Content).
POST	/conversation/create	Bearer JWT	Create a conversation from a JSON array of participant IDs.
POST	/conversation/get-or-create	Bearer JWT	Find or create a conversation (user1Id, user2Id).
GET	/conversation/my-conversations/{userId}	Bearer JWT	List all conversations containing userId.
DELETE	/conversation/delete-message/{conversationId}/{messageId}	Bearer JWT	Remove a message from a conversation and return the updated conversation.
WebSocket / STOMP
Setting	Value
Handshake endpoint	/chat (raw WebSocket, allowed origin patterns *)
Application prefix	/app
Broker prefix	/topic
Send message	Publish { "conversationId", "senderId", "message" } to /app/chat.send → broadcasts Conversation to /topic/messages
Message history	Publish conversationId to /app/chat.history → broadcasts List<Message> to /topic/history
How to Run Locally
Prerequisites
Java 21 (JDK)
Node.js (18+ recommended) and npm
MongoDB (local instance or MongoDB Atlas cluster)
IntelliJ IDEA (optional, recommended for running the backend)
1. Clone the repository
bash
git clone https://github.com/Shashankpanchwatkar/Chattingapplication.git
cd Chattingapplication
2. Required Backend Environment Variables

The backend reads these variables from backend/src/main/resources/application.yaml:

Variable	Required	Default	Description
MONGO_URI	Yes	—	MongoDB connection string (e.g., mongodb://localhost:27017/chattingapp or Atlas URI)
JWT_SECRET	Yes	—	Secret key for HS256 JWT signing/verification (at least 32 characters / 256 bits)
CORS_ALLOWED_ORIGINS	No	http://localhost:3000	Comma-separated list of allowed frontend origins

Note: Spring Boot does not automatically load a .env file in this project because no dotenv dependency is configured in pom.xml. Pass the variables via IntelliJ Run Configuration or export them in your terminal.

Option A: Run in IntelliJ IDEA (Recommended)
Backend (backend/)
Open IntelliJ IDEA → File → Open → select the ChattingApp/backend folder (or open the root ChattingApp folder and wait for Maven to import backend/pom.xml).
If prompted Load Maven Project, click Load.
Set the project JDK to Java 21:
File → Project Structure → Project → SDK → select JDK 21.
Enable Lombok annotation processing (required for @Data, @Slf4j, @RequiredArgsConstructor):
Settings / Preferences → Build, Execution, Deployment → Compiler → Annotation Processors → check Enable annotation processing.
Configure Environment Variables on the Run Configuration:
Open backend/src/main/java/com/example/ChattingApp/ChattingApplication.java.
Click the dropdown next to the Run (▶) button → Edit Configurations....
Select ChattingApplication (or create a new Application / Spring Boot configuration with Main class com.example.ChattingApp.ChattingApplication).
In Environment variables, add:
text
MONGO_URI=mongodb://localhost:27017/chattingapp;JWT_SECRET=replace-with-a-random-secret-at-least-32-chars-long;CORS_ALLOWED_ORIGINS=http://localhost:3000
Click Apply → OK.
Click Run (▶) (or Debug). The backend starts on http://localhost:8081.
Confirm in the Run console that Spring Boot starts cleanly and logs hello world.
Frontend (frontend/)
Update the local URLs first if pointing to your local backend (see Step 3 below).
Open IntelliJ's built-in Terminal tab (Alt+F12 on Windows / Opt+F12 on macOS):
bash
cd frontend
npm install
npm start
(Alternatively, in IntelliJ IDEA Ultimate, right-click frontend/package.json → Run 'start'.)
The frontend opens at http://localhost:3000.
Option B: Run from Terminal

Windows (PowerShell):

powershell
cd backend
$env:MONGO_URI="mongodb://localhost:27017/chattingapp"
$env:JWT_SECRET="replace-with-a-random-secret-at-least-32-chars-long"
$env:CORS_ALLOWED_ORIGINS="http://localhost:3000"
.\mvnw.cmd spring-boot:run

macOS / Linux / Git Bash:

bash
cd backend
export MONGO_URI="mongodb://localhost:27017/chattingapp"
export JWT_SECRET="replace-with-a-random-secret-at-least-32-chars-long"
export CORS_ALLOWED_ORIGINS="http://localhost:3000"
./mvnw spring-boot:run

The backend starts on http://localhost:8081.

3. Configure Frontend URLs for Local Dev

Before running against your local backend, note how the frontend currently resolves backend URLs:

REST calls use const API_BASE_URL = "/api"; in:
frontend/src/Components/Login/Login.jsx
frontend/src/Components/Chat/ChatService.jsx
In production, frontend/Vercel.json rewrites /api/* to the hosted backend. For local dev, either add a proxy in frontend/package.json ("proxy": "http://localhost:8081" with /api stripped via http-proxy-middleware in src/setupProxy.js) or temporarily change API_BASE_URL to "http://localhost:8081".
WebSocket URL is hardcoded in frontend/src/Components/Chat/useChat.js:
const WS_URL = "wss://chat.shashank.cyou/chat";
For local dev, change it to ws://localhost:8081/chat (or drive it from an env var such as process.env.REACT_APP_WS_URL).

Install dependencies and start the dev server:

bash
cd frontend
npm install
npm start

The frontend opens at http://localhost:3000.

4. Useful Commands
bash
# Run backend tests
cd backend && ./mvnw test        # (Windows: .\mvnw.cmd test)
# Build backend JAR
cd backend && ./mvnw clean package
# Build frontend for production
cd frontend && npm run build
# Run frontend tests
cd frontend && npm test
Troubleshooting (Local Setup)
Port 8081 already in use: Stop any running Java/Spring process or change server.port in backend/src/main/resources/application.yaml.
Missing MONGO_URI / JWT_SECRET error on startup: Double-check the Environment variables field in your IntelliJ Run Configuration (or confirm you exported them in the same terminal session).
JWT key length error: Make sure JWT_SECRET is at least 32 characters (256 bits) for HS256 signing.
Lombok errors (cannot find symbol: log or getters/setters): Enable Annotation Processing in IntelliJ and reload Maven (Maven tool window → Reload All Maven Projects).
CORS error in browser: Ensure CORS_ALLOWED_ORIGINS includes http://localhost:3000 (exact scheme + host + port, no trailing slash).
Known Notes & Cleanup Recommendations
Tracked .env file: backend/.env is currently tracked in git even though .gitignore lists **/.env. Remove it from git tracking (git rm --cached backend/.env), keep a .env.example with placeholder keys, and rotate any exposed MONGO_URI / JWT_SECRET values.
Duplicate backend directory: frontend/backend/ contains an older copy of backend/ (with hardcoded CORS origins). Only the root backend/ directory should be maintained.
Merge conflict in frontend/README.md: Contains unresolved git conflict markers from initializing Create React App.
WebSocket authentication: /chat is currently permitted without HTTP auth in SecurityConfig.java, and WebsocketConfig.java does not yet validate the STOMP CONNECT Authorization header with a channel interceptor.
Vercel config filename: frontend/Vercel.json uses an uppercase V; Vercel expects lowercase vercel.json on case-sensitive systems, and it points to a hardcoded server IP.
Partially wired features:
The frontend subscribes to /topic/presence, which the backend does not publish to yet.
ProfileSetup.jsx stores the chosen image as a browser blob URL in localStorage instead of persisting via PUT /users/update-user/{id}.
User search in Chat.jsx queries by User ID (GET /users/get-user/{id}).
The Contacts entity, ResponceRequest DTO, and /app/chat.history STOMP handler exist on the backend but are not yet used by the frontend.
