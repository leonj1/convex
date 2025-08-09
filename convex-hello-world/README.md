# Convex Hello World

A real-time messaging application demonstrating Convex's reactive database capabilities with React and TypeScript.

## Features

- Real-time message synchronization across all connected clients
- Create, read, update, and delete messages
- Live message counter
- TypeScript-first development
- Responsive design with modern UI

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Convex (Reactive Database)
- **Styling**: CSS with modern gradient design

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up Convex (requires authentication):
```bash
npx convex dev
```

This will prompt you to log in to Convex and create a new project. The command will generate a `.env.local` file with your Convex deployment URL.

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
convex-hello-world/
├── convex/                    # Backend functions
│   ├── _generated/           # Auto-generated Convex files
│   ├── schema.ts            # Database schema
│   └── messages.ts          # Message CRUD operations
├── src/
│   ├── components/          # React components
│   ├── hooks/              # Custom hooks
│   ├── App.tsx            # Main application
│   └── main.tsx           # Entry point with Convex provider
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npx convex dev` - Start Convex backend in development mode
- `npx convex deploy` - Deploy to Convex production

## Environment Variables

Create a `.env.local` file with:

```env
VITE_CONVEX_URL=your_convex_deployment_url
```

## How It Works

1. **Backend**: Convex functions in `/convex` define the database schema and server-side logic
2. **Real-time Sync**: Convex automatically syncs data changes to all connected clients via WebSocket
3. **React Integration**: The `useQuery` and `useMutation` hooks provide reactive data binding
4. **Type Safety**: Full TypeScript support from database schema to React components

## Features Demonstration

- **Create Message**: Enter your name and message, click "Send Message"
- **Edit Message**: Click "Edit" on any message, modify content, and save
- **Delete Message**: Click "Delete" to remove a message
- **Real-time Updates**: Open multiple browser tabs to see instant synchronization
- **Message Counter**: Watch the statistics update live as messages are added/removed

## License

MIT
