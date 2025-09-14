# Smart Team Chat UI

A modern, dark-themed team chat application built with React and TypeScript. It features a sleek user interface with AI-enhanced functionalities for smarter team communication.

## Key Features

- Modern Dark Theme UI
- Real-time Chat Interface
- AI-Enhanced Features:
  - Smart Reply Suggestions
  - Thread Summarization
  - Icebreaker Generation
- Responsive Design
- Intuitive Navigation

## Project Structure

```
smart-team-chat-ui
├── src
│   ├── components
│   │   ├── ChatList.tsx
│   │   ├── ChatWindow.tsx
│   │   ├── NewChat.tsx
│   │   └── IcebreakerGenerator.tsx
│   ├── screens
│   │   ├── ChatListScreen.tsx
│   │   ├── ChatWindowScreen.tsx
│   │   └── NewChatScreen.tsx
│   ├── App.tsx
│   ├── index.tsx
│   └── types
│       └── index.ts
├── public
│   └── index.html
├── package.json
├── tsconfig.json
└── README.md
```

## Features in Detail

### Chat Interface

- **Chat List**: Modern dark-themed list of conversations with latest messages and timestamps
- **Chat Window**: Thread view with message bubbles and status indicators
- **New Chat**: Streamlined chat creation with AI-powered icebreakers

### AI Features

- **Smart Reply**: Contextual reply suggestions based on conversation
- **Thread Summary**: Quick AI-generated summaries of chat discussions
- **Icebreakers**: Dynamic conversation starters for new chats

### UI/UX Features

- **Dark Theme**: Eye-friendly dark mode with carefully chosen colors
- **Responsive Design**: Adapts seamlessly to different screen sizes
- **Visual Feedback**: Smooth transitions and loading states
- **Intuitive Navigation**: Easy switching between chats and features

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd smart-team-chat-ui
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Usage

To start the application, run:

```
npm start
```

This will launch the app in your default web browser.

## Tech Stack

- **React**: Frontend framework
- **TypeScript**: Type-safe development
- **React Router**: Navigation and routing
- **CSS-in-JS**: Styled components using inline styles
- **Modern JavaScript**: ES6+ features

## Development

### Running the Development Server

```bash
npm start
```

The app will be available at [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
```

This will create an optimized production build in the `build` folder.
