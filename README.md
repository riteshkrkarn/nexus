# Nexus 🎮

A real-time gaming-focused chat application that evolves from basic WebSocket messaging to a comprehensive gaming community platform. Built as a portfolio project to demonstrate progressive feature development and modern web technologies.

## 🚀 Project Overview

This project showcases the evolution of a simple chat app into a full-featured gaming community platform through five distinct phases, each building upon the previous one.

## 📋 Development Phases

### Phase 1: Basic Real-time Chat ✅

_Foundation Layer_

- Real-time messaging with WebSockets
- Room creation and joining
- Basic message broadcasting
- Simple user presence

**Tech Stack:** Node.js, Socket.io, TypeScript

### Phase 2: Data Persistence 🔄

_Database Integration_

- PostgreSQL database integration
- User authentication system
- Message history storage
- Persistent room management
- User session handling

**New Tech:** PostgreSQL, JWT Authentication, bcrypt

### Phase 3: Gaming Context 🎯

_Gaming-Focused Transformation_

- Rebrand "rooms" → "game servers"
- Game selection system (Valorant, LoL, CS2, etc.)
- Server categories (#general, #lfg, #ranked)
- User gaming profiles
- Game-specific server discovery

**Features:** Game integration, categorized channels, user preferences

### Phase 4: Community Features 👥

_Social Gaming Platform_

- Online user lists per server
- Role-based permissions (Admin, Moderator, Member)
- Direct messaging system
- Friend system with requests
- User status and activity tracking

**Features:** Social connections, moderation tools, enhanced UX

### Phase 5: Advanced Platform 🔥

_Enterprise-Level Features_

- Threaded conversations
- File sharing and media support
- Voice channel indicators
- Tournament organization tools
- Advanced moderation features
- Mobile-responsive design

**Features:** Content management, competitive gaming tools, scalability

## 🛠️ Technology Stack

### Core Technologies

- **Backend:** Node.js, TypeScript, Express
- **Real-time:** Socket.io
- **Database:** PostgreSQL
- **Authentication:** JWT, bcrypt
- **Frontend:** HTML5, CSS3, JavaScript/TypeScript

### Development Tools

- **Build:** Webpack/Vite
- **Testing:** Jest, Supertest
- **Linting:** ESLint, Prettier
- **Process Management:** PM2 (production)

## 🏗️ Architecture

```
├── src/
│   ├── server/
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Auth, validation
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── socket/          # WebSocket handlers
│   │   └── utils/           # Helper functions
│   ├── client/
│   │   ├── components/      # UI components
│   │   ├── services/        # API calls
│   │   ├── socket/          # Client socket handling
│   │   └── styles/          # CSS/SCSS files
│   └── shared/              # Shared types/interfaces
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL (v14+)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd nexus

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Set up database
npm run db:setup

# Start development server
npm run dev
```

### Environment Variables

```env
PORT=3000
DATABASE_URL=postgresql://username:password@localhost:5432/gaming_chat
JWT_SECRET=your-secret-key
NODE_ENV=development
```

## 📱 Features by Phase

| Feature             | Phase 1 | Phase 2 | Phase 3 | Phase 4 | Phase 5 |
| ------------------- | ------- | ------- | ------- | ------- | ------- |
| Real-time messaging | ✅      | ✅      | ✅      | ✅      | ✅      |
| User accounts       | ❌      | ✅      | ✅      | ✅      | ✅      |
| Message persistence | ❌      | ✅      | ✅      | ✅      | ✅      |
| Game servers        | ❌      | ❌      | ✅      | ✅      | ✅      |
| User roles          | ❌      | ❌      | ❌      | ✅      | ✅      |
| Direct messages     | ❌      | ❌      | ❌      | ✅      | ✅      |
| File sharing        | ❌      | ❌      | ❌      | ❌      | ✅      |
| Tournaments         | ❌      | ❌      | ❌      | ❌      | ✅      |

## 🎯 Current Status

**Phase:** 1 (Basic Real-time Chat)
**Status:** In Development 🔧

### Completed Features

- [ ] WebSocket connection setup
- [ ] Basic room functionality
- [ ] Message broadcasting
- [ ] User presence tracking

### Next Steps

- Implement basic chat interface
- Add room management
- Set up message broadcasting
- Create user presence system

## 🤝 Contributing

This is a portfolio project, but suggestions and feedback are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🔗 Links

- **Live Demo:** [Coming Soon]
- **Portfolio:** [Your Portfolio URL]
- **LinkedIn:** [Your LinkedIn]

---

_Building the future of gaming communication, one phase at a time._ 🚀
