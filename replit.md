# Replit.md

## Overview

YUGMA is a modern dashboard application built with React, Express.js, and TypeScript. It provides a configurable analytics dashboard with AI-powered insights and chat functionality. The application features role-based access control, dark/light theme support, and a responsive design using Tailwind CSS and shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: React Context API for global state (auth, theme, app data)
- **Routing**: Wouter for lightweight client-side routing
- **Data Fetching**: TanStack Query for server state management
- **Animation**: Framer Motion for smooth UI transitions

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Development**: ESM modules with tsx for TypeScript execution
- **Build System**: esbuild for production bundling
- **Middleware**: Custom logging, JSON parsing, and error handling
- **Development Tools**: Vite integration for hot module replacement

### Authentication & Authorization
- **Strategy**: Session-based authentication with hardcoded users (admin/user roles)
- **Storage**: Local storage for session persistence
- **Security**: Rate limiting with account lockout after failed attempts
- **Access Control**: Role-based permissions for dashboard cards

### Data Storage
- **Primary**: In-memory storage using Map structures for development
- **Schema**: Drizzle ORM configured for PostgreSQL (ready for database integration)
- **Configuration**: Database credentials through environment variables
- **Local Persistence**: Browser localStorage for user preferences and session data

### AI Integration
- **Provider**: OpenAI GPT-4o for content generation
- **Features**: 
  - Dynamic card summary generation based on card metadata
  - Interactive chat responses with conversation context
  - Fallback responses for API failures
- **Configuration**: API key through environment variables with fallback defaults

### Development Environment
- **Bundler**: Vite with React plugin and development optimizations
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Hot Reload**: Development server with error overlay and file watching
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)

## External Dependencies

### Core Framework Dependencies
- **@vitejs/plugin-react**: React integration for Vite bundler
- **express**: Web application framework for Node.js
- **wouter**: Lightweight routing library for React
- **drizzle-orm**: Type-safe ORM for database operations
- **@neondatabase/serverless**: PostgreSQL driver for serverless environments

### UI Component Libraries
- **@radix-ui/**: Complete set of low-level UI primitives (dialogs, dropdowns, forms, etc.)
- **tailwindcss**: Utility-first CSS framework for styling
- **class-variance-authority**: Utility for creating variant-based component APIs
- **lucide-react**: Icon library with React components

### State Management & Data Fetching
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Form state management with validation
- **@hookform/resolvers**: Validation resolvers for react-hook-form

### AI & External Services
- **openai**: Official OpenAI API client for GPT integration
- **zod**: TypeScript-first schema validation library

### Development Tools
- **tsx**: TypeScript execution engine for Node.js
- **esbuild**: Fast JavaScript bundler for production builds
- **postcss**: CSS processing with autoprefixer plugin
- **@replit/vite-plugin-runtime-error-modal**: Development error handling