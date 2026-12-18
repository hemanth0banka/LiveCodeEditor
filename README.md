# LiveCodeEditor

![CI](https://github.com/hemanth0banka/LiveCodeEditor/actions/workflows/ci.yml/badge.svg)

A browser-based code editor for creating and managing HTML, CSS, and JavaScript projects. It combines an editor with a live preview, user authentication, project management, and Gemini-assisted suggestions.

## Features

- **Code editing:** Write HTML, CSS, and JavaScript in the browser.
- **Live preview:** Preview the current project while editing.
- **Project management:** Create, save, load, and delete user projects.
- **File download:** Download project files.
- **Authentication:** Sign up, log in, and recover an account using the password-reset flow.
- **Protected sessions:** JWT-based authentication with password hashing.
- **AI assistance:** Request code suggestions through the Gemini API.
- **Real-time communication:** Socket.IO is used for client/server communication.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Real-time communication | Socket.IO |
| AI integration | Gemini API |
| Authentication | JWT, bcrypt |

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB connection
- Gemini API key for AI-assisted suggestions
- Email-provider credentials for the configured password-recovery flow

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/hemanth0banka/LiveCodeEditor.git
   cd LiveCodeEditor
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root and configure the values used by the application:

   ```env
   MONGO_URI=
   JWT_SECRET=
   AI_API_KEY=
   PORT=3000
   SALT=10
   SIB_SENDER_EMAIL=
   SIBAPIKEY=
   ```

   Keep credentials private and do not commit the `.env` file.

4. Start the server:

   ```bash
   node app.js
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Scope

The repository contains the application server, browser-facing editor, authentication flow, project-management functionality, and AI integration. For exact route details and implementation behavior, refer to the corresponding source files.

## Author

Hemanth Kumar Banka · [GitHub](https://github.com/hemanth0banka)
