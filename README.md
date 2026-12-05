# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

# 🤖 AI ChatBot Application

A Full-Stack AI ChatBot Application built using React.js, Spring Boot, MongoDB, JWT Authentication, and Google Gemini AI.

The application enables users to create chat sessions, communicate with an AI assistant, manage conversation history, submit feedback, and view analytics through an admin dashboard.

---

## 🚀 Features

### User Features

- User Registration
- User Login with JWT Authentication
- AI Chat using Google Gemini AI
- Chat Session Management
- Recent Chats
- Chat History
- Settings Page
- Dark / Light Mode
- Feedback Submission
- Secure Authentication

### Admin Features

- Total Users Count
- Total Chat Sessions Count
- Total Messages Count
- Total Feedback Count
- User Management
---

## 🛠 Tech Stack

### Frontend

- React.js
- React Router DOM
- Axios
- React Markdown
- CSS3

### Backend

- Java 17
- Spring Boot
- Spring Security
- JWT Authentication
- REST APIs
- Lombok

### Database

- MongoDB
- MongoDB Compass

### AI Integration

- Google Gemini AI API

### Tools

- IntelliJ IDEA
- Postman
- Maven
- Git & GitHub

---

## 📂 Project Structure

### Frontend

```text
src/
│
├── components/
│   ├── ChatArea.jsx
│   ├── ChatInput.jsx
│   ├── MessageBubble.jsx
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── RecentChats.jsx
│   └── NewChatButton.jsx
│
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── History.jsx
│   ├── Settings.jsx
│   ├── Feedback.jsx
│   └── AdminDashboard.jsx
│
├── services/
│   ├── authService.js
│   ├── chatService.js
│   ├── sessionService.js
│   ├── feedbackService.js
│   └── adminService.js
│
├── layouts/
│   └── DashboardLayout.jsx
│
├── utils/
│   └── api.js
│
└── App.jsx
```

### Backend

```text
src/main/java/com/example/chatbot
│
├── controller
│   ├── AuthController.java
│   ├── ChatController.java
│   ├── ChatSessionController.java
│   ├── FeedbackController.java
│   └── AdminController.java
│
├── service
│   ├── AuthService.java
│   ├── ChatService.java
│   ├── GeminiService.java
│   ├── ChatSessionService.java
│   ├── FeedbackService.java
│   └── AdminService.java
│
├── repository
│   ├── UserRepository.java
│   ├── MessageRepository.java
│   ├── ChatSessionRepository.java
│   └── FeedbackRepository.java
│
├── entity
│   ├── User.java
│   ├── Message.java
│   ├── ChatSession.java
│   └── Feedback.java
│
├── dto
│
├── config
│
└── util
    └── JwtUtil.java
```

---

## 🔐 Authentication

- User Registration
- User Login
- JWT Token Generation
- Protected Endpoints
- Spring Security Integration
- Role-Based Authorization

---

## 🤖 AI Chat Flow

```text
User Question
      ↓
React Frontend
      ↓
Spring Boot REST API
      ↓
Gemini AI API
      ↓
AI Response Generated
      ↓
Store in MongoDB
      ↓
Display Response
```

---


## 📡 API Endpoints

### Authentication

```http
POST /api/auth/register

POST /api/auth/login
```

### Chat

```http
POST /api/chat/ask

GET /api/chat/history/{sessionId}

DELETE /api/chat/{messageId}
```

### Sessions

```http
POST /api/session/create

GET /api/session/user/{userId}
```

### Feedback

```http
POST /api/feedback

GET /api/feedback
```

### Admin

```http
GET /api/admin/dashboard

GET /api/admin/users

DELETE /api/admin/user/{id}
```

---

## 📊 Admin Dashboard

The Admin Dashboard provides:

- Total Users
- Total Chat Sessions
- Total Messages
- Total Feedback
- User Management
- Analytics Charts

---

## 💬 Chat Session Management

Features:

- New Chat Creation
- Recent Chats
- Chat History
- Session-Based Conversations
- MongoDB Conversation Storage

---

## 🎨 UI Features

- Responsive Design
- Dark Mode
- Light Mode
- Modern Chat Interface
- Sidebar Navigation
- Session-Based Navigation

---

## 📸 Screenshots



-![register.png](../../../../OneDrive/Desktop/register.png)

![login.png](../../../../OneDrive/Desktop/login.png)
![dashboard.png](../../../../OneDrive/Desktop/dashboard.png)
![chathistory.png](../../../../OneDrive/Desktop/chathistory.png)
![searchingchat.png](../../../../OneDrive/Desktop/searchingchat.png)
![Airesponse.png](../../../../OneDrive/Desktop/Airesponse.png)
![chatsettings.png](../../../../OneDrive/Desktop/chatsettings.png)
![darkmodechat.png](../../../../OneDrive/Desktop/darkmodechat.png)
![feedback.png](../../../../OneDrive/Desktop/feedback.png)
![notgotAiresponse.png](../../../../OneDrive/Desktop/notgotAiresponse.png)
![admindashboard.png](../../../../OneDrive/Desktop/admindashboard.png)
![recentusers.png](../../../../OneDrive/Desktop/recentusers.png)
![forgotpassword.png](../../../../OneDrive/Desktop/forgotpassword.png)
![recentChats.png](../../../../OneDrive/Desktop/recentChats.png)

## 🔮 Future Enhancements

- Voice Input Support
- Text-to-Speech Responses
- Export Chat as PDF
- Real-Time Messaging using WebSockets
- Multi-Language Support
- AI Response Rating
- Chat Search Functionality



