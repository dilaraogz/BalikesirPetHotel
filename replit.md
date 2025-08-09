# Pet Hotel Management System

## Overview

This is a modern pet hotel booking and management website built for Balıkesir Pet Oteli (Balıkesir Pet Hotel). The application provides a complete digital presence for a pet hotel business, featuring a beautiful landing page with service information, gallery, testimonials, and a contact/booking system. The system allows pet owners to learn about services and submit booking requests, while providing basic contact request management functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI design
- **State Management**: TanStack React Query for server state management and data fetching
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Components**: Comprehensive shadcn/ui component system with Radix UI primitives

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Development Server**: Custom Vite integration for seamless full-stack development
- **Data Storage**: Abstracted storage interface with in-memory implementation (MemStorage)
- **API Design**: RESTful endpoints for contact form submissions and admin data retrieval
- **Request Handling**: Express middleware for JSON parsing, URL encoding, and request logging

### Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect configuration
- **Schema Definition**: Type-safe schema definitions in shared directory
- **Tables**: Users table for potential authentication, ContactRequests table for booking submissions
- **Validation**: Zod schema validation for runtime type checking and data validation
- **Migration**: Drizzle Kit for database schema migrations

### Shared Type System
- **Schema Location**: Centralized in `/shared/schema.ts` for type consistency across frontend and backend
- **Validation**: Zod schemas for both insert and select operations
- **Type Generation**: Automated TypeScript type generation from database schema
- **Data Models**: User model for authentication, ContactRequest model for booking submissions

### Development Workflow
- **TypeScript Configuration**: Shared tsconfig across client, server, and shared code
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)
- **Hot Reload**: Vite development server with HMR for rapid development
- **Error Handling**: Runtime error overlay for development debugging

## External Dependencies

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Radix UI**: Unstyled, accessible UI primitives for complex components
- **shadcn/ui**: Pre-built component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography

### Database and ORM
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver
- **Drizzle ORM**: Type-safe ORM for PostgreSQL interactions
- **Drizzle Kit**: Database migration and schema management tool

### Development Tools
- **Vite**: Build tool and development server
- **TanStack React Query**: Data fetching and caching library
- **React Hook Form**: Form management with validation
- **Zod**: Runtime type validation and schema parsing

### Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional className utility
- **class-variance-authority**: Component variant styling utility