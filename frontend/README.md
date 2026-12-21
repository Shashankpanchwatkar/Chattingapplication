<<<<<<< HEAD
# 💬 Real-Time Chatting Application

A full-stack real-time messaging application built with **Spring Boot, MongoDB, WebSocket/STOMP, JWT Authentication, and React**.

The application provides user authentication, profile management, one-to-one conversations, real-time messaging, conversation history, and message management.

## 🚀 Features

* 🔐 User Signup & Signin
* 🔑 JWT-based authentication
* 🔒 Password encryption using BCrypt
* 👤 User profile management
* 🖼️ Profile picture support
* 💬 One-to-one conversations
* ⚡ Real-time messaging using WebSocket/STOMP
* 📨 Message history
* 🗑️ Message deletion
* 🔎 Search users by username
* 💾 MongoDB persistence
* 🌐 RESTful APIs
* 🔄 Real-time communication between clients

## 🛠️ Technology Stack

### Backend

* Java
* Spring Boot
* Spring Security
* Spring Data MongoDB
* Spring WebSocket
* STOMP
* JWT
* Maven
* Lombok

### Database

* MongoDB

### Frontend

* React
* JavaScript
* HTML
* CSS
* WebSocket/STOMP client

## 🏗️ Backend Architecture

```text
backend/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/ChattingApp/
│   │   │
│   │   ├── Controller/
│   │   │   ├── AuthController
│   │   │   ├── ChatController
│   │   │   ├── ConversationController
│   │   │   └── UserController
│   │   │
│   │   ├── Service/
│   │   │   ├── AuthService
│   │   │   ├── ConversationService
│   │   │   └── UserService
│   │   │
│   │   ├── Repository/
│   │   │   ├── UserRepository
│   │   │   └── ConversationRepository
│   │   │
│   │   ├── Entities/
│   │   │   ├── User
│   │   │   ├── Message
│   │   │   ├── Conversation
│   │   │   └── Contacts
│   │   │
│   │   ├── Dto/
│   │   └── Config/
│   │       ├── SecurityConfig
│   │       └── WebsocketConfig
│   │
│   └── resources/
│       └── application.yaml
│
└── pom.xml
```

## 🔐 Authentication

The application implements authentication using **Spring Security and JWT**.

### Signup

```http
POST /auth/signup
```

Example request:

```json
{
  "username": "john",
  "email": "john@example.com",
  "password": "password"
}
```

### Signin

```http
POST /auth/signin
```

After successful authentication, the server generates a JWT token that can be used to access protected resources.

Passwords are stored using BCrypt hashing rather than plain text.

## ⚡ Real-Time Messaging

The application uses **WebSocket with STOMP** for real-time communication.

WebSocket endpoint:

```text
/chat
```

Message destination:

```text
/app/chat.send
```

Messages are broadcast through:

```text
/topic/messages
```

This allows connected clients to receive messages without repeatedly polling the server.

## 💬 Conversation Management

The application supports:

* Creating conversations
* Finding or creating conversations between users
* Retrieving a user's conversations
* Retrieving message history
* Sending messages
* Deleting messages

Example endpoints:

```http
POST   /conversation/create
POST   /conversation/get-or-create
GET    /conversation/my-conversations/{userId}
DELETE /conversation/delete-message/{conversationId}/{messageId}
```

## 👤 User Management

User APIs provide functionality for:

```http
GET    /users/get-user/{id}
GET    /users/get-user-by-username/{username}
PUT    /users/update-user/{id}
DELETE /users/delete-user/{id}
```

The user model contains information such as:

```text
id
username
email
password
profilePicture
```

## 🗄️ Database Design

MongoDB is used for persistence.

Main collections:

```text
users
conversations
contacts
```

A conversation contains participants and messages along with creation and update timestamps.

## 🔄 Application Flow

```text
                    ┌───────────────┐
                    │    React UI   │
                    └───────┬───────┘
                            │
                 REST APIs / WebSocket
                            │
                            ▼
                ┌─────────────────────┐
                │    Spring Boot      │
                │      Backend        │
                └─────────┬───────────┘
                          │
             ┌────────────┼────────────┐
             │            │            │
             ▼            ▼            ▼
        Controllers    Services     WebSocket
             │            │            │
             └────────────┼────────────┘
                          │
                          ▼
                   ┌─────────────┐
                   │   MongoDB   │
                   └─────────────┘
```

## ▶️ Running the Backend

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repository.git
cd your-repository
```

### 2. Configure environment variables

Create a `.env` file locally:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Never commit your `.env` file.

### 3. Run the application

Using Maven:

```bash
./mvnw spring-boot:run
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

The backend runs on:

```text
http://localhost:8081
```

## 🔒 Security Considerations

* JWT-based authentication
* BCrypt password hashing
* Protected API endpoints
* Environment variables for sensitive configuration
* CORS configuration
* Secrets excluded from source control

## 📈 Future DevOps Improvements

The project can be extended toward a cloud-native deployment architecture:

```text
GitHub
   │
   ▼
Jenkins / GitHub Actions
   │
   ▼
Docker Image
   │
   ▼
Container Registry
   │
   ▼
Kubernetes / AWS EKS
   │
   ├── Spring Boot Application
   │
   ├── Load Balancer
   │
   └── MongoDB
```

Planned improvements include:

* Docker containerization
* Kubernetes deployment
* Helm charts
* Terraform Infrastructure as Code
* Jenkins CI/CD pipeline
* AWS deployment
* Prometheus monitoring
* Grafana dashboards
* Centralized logging
* Automated testing

## 🎯 Learning Objectives

This project was developed to gain practical experience in:

* Java backend development
* Spring Boot
* REST API design
* Spring Security
* JWT authentication
* WebSocket communication
* STOMP messaging
* MongoDB
* Git/GitHub
* Application architecture
* Cloud and DevOps deployment concepts

## 👨‍💻 Author

**Shashank Sanjay Panchwatkar**

Computer Science Engineering Student
Java | Spring Boot | React | AWS | Docker | DevOps

GitHub:
https://github.com/Shashankpanchwatkar

---

⭐ If you find this project useful, consider giving it a star.
=======
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
>>>>>>> 1463209 (Initialize project using Create React App)
