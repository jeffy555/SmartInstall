# SmartSoft - Intelligent Software Bundler

## Overview

SmartSoft is an AI-powered software bundler that analyzes system specifications and creates unified installers for multiple applications. The application features a React frontend with a Node.js/Express backend, utilizing AI recommendations to help users select compatible software packages based on their system requirements and goals.

The platform provides an intelligent workflow that includes system detection, AI-powered software recommendations, manual software selection, and bundle generation. Users can interact with an AI assistant to describe their needs and receive personalized software suggestions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, built using Vite
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom design system inspired by Notion and Linear
- **State Management**: TanStack Query for server state, React hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Theme System**: Light/dark mode support with CSS custom properties

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for software catalog and AI recommendations
- **Data Layer**: In-memory storage with mock software catalog
- **AI Integration**: OpenAI API integration for intelligent software recommendations

### Component Design
The application follows a modular component architecture with:
- **SystemSpecs**: Automatic system detection and display
- **SoftwareSelector**: Searchable software catalog with filtering
- **AIChat**: Conversational interface for software recommendations
- **BundlePreview**: Summary and generation of software bundles
- **ThemeToggle**: Dark/light mode switching

### Data Models
- **Software Items**: Comprehensive catalog with versions, dependencies, and system requirements
- **System Specifications**: OS, CPU, RAM, GPU, and storage information
- **AI Recommendations**: Request/response schemas for intelligent suggestions
- **Bundle Generation**: Selected software packages with metadata

### Design System
The UI follows a productivity-focused design approach with:
- **Color Palette**: Deep navy primary, emerald accent, neutral backgrounds
- **Typography**: Inter for UI text, JetBrains Mono for technical details
- **Layout**: Consistent spacing using Tailwind units (4, 6, 8, 12)
- **Components**: Clean cards, elevated panels, and technical interfaces

## External Dependencies

### Database
- **Drizzle ORM**: Configured for PostgreSQL with schema definitions
- **Neon Database**: Cloud PostgreSQL provider integration
- **Connection**: Uses DATABASE_URL environment variable

### AI Services
- **OpenAI API**: GPT model integration for software recommendations
- **Configuration**: Requires OPENAI_API_KEY environment variable
- **Model**: Uses latest GPT model for intelligent suggestions

### UI Libraries
- **Radix UI**: Accessible component primitives for complex interactions
- **Lucide Icons**: Consistent icon library throughout the application
- **Class Variance Authority**: Type-safe component variant management
- **CMDK**: Command palette and search functionality

### Development Tools
- **Vite**: Fast build tool with HMR and TypeScript support
- **PostCSS**: CSS processing with Tailwind integration
- **ESBuild**: Fast bundling for production builds
- **Replit Integration**: Development environment optimization

### Session Management
- **Connect PG Simple**: PostgreSQL session store for Express
- **Express Session**: Server-side session management

The application is designed to be deployment-ready with proper environment configuration and scalable architecture patterns.