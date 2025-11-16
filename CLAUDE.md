# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## ⚠️ IMPORTANT: Read First

**Always refer to `document/remember.md`** - This file contains the project's learning objectives, developer background, and Claude's role as a coding instructor.

### Key Points from remember.md:
- **Project Goal**: Build a CRUD board application for backend learning
- **Developer Background**: Frontend developer learning backend development
- **Development Flow**: Frontend UI first → Backend API implementation
- **Code Comments**: All comments must be in Korean (한글)
- **Teaching Approach**: Explain concepts thoroughly, compare with frontend when helpful, provide best practices

## Project Overview

This is a full-stack board application with:
- **Frontend**: Next.js 16 (App Router) with React 19, TypeScript, Tailwind CSS 4, and shadcn/ui
- **Backend**: Spring Boot 3.5.7 with Kotlin, JPA, and H2 database

The project is split into two separate directories:
- `client/` - Next.js frontend application
- `backend/` - Spring Boot Kotlin backend application

## Development Commands

### Frontend (client/)
```bash
# Development server (runs on http://localhost:3000)
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint
```

### Backend (backend/)
```bash
# Run the Spring Boot application
./gradlew bootRun

# Build the project
./gradlew build

# Run tests
./gradlew test

# Clean build artifacts
./gradlew clean
```

## Architecture

### Frontend Architecture
- **Framework**: Next.js 16 with App Router (file-based routing in `client/app/`)
- **Styling**: Tailwind CSS 4 (uses `@tailwindcss/postcss` plugin)
- **UI Components**: shadcn/ui - Copy-paste component library built on Radix UI and Tailwind CSS
- **Fonts**: Geist Sans and Geist Mono loaded via `next/font/google`
- **TypeScript**: Strict mode enabled with path alias `@/*` pointing to root
- **Layout**: Root layout in `app/layout.tsx` applies fonts and metadata globally
- **Entry Point**: `app/page.tsx` is the home page component

### Backend Architecture
- **Framework**: Spring Boot 3.5.7 with Kotlin 1.9.25
- **Package**: `com.board.board` - all source files under this package
- **Database**: H2 in-memory database (runtime dependency)
- **JPA**: Spring Data JPA with Kotlin plugin configured for entity classes
- **Build Tool**: Gradle with Kotlin DSL
- **Java Version**: Java 21 (configured via toolchain)
- **Entry Point**: `BoardApplication.kt` with `@SpringBootApplication` annotation

### Backend JPA Configuration
The build includes `allOpen` plugin configuration that automatically opens Kotlin classes annotated with:
- `@Entity`
- `@MappedSuperclass`
- `@Embeddable`

This is required because JPA requires entity classes to be open, but Kotlin classes are final by default.

### Testing
- **Frontend**: No testing framework configured yet
- **Backend**: JUnit 5 with Spring Boot Test and Kotlin Test

## Project-Specific Patterns

### Frontend
- Uses Next.js App Router convention (not Pages Router)
- Tailwind classes use the v4 syntax
- Dark mode support via `dark:` prefix in Tailwind classes
- Components use TypeScript with React 19's type definitions
- shadcn/ui components should be copied into the project (not installed as dependency)
- UI components will be placed in `components/ui/` directory when added

### Backend
- Kotlin files use `.kt` extension
- Entity classes should use JPA annotations from `jakarta.persistence`
- Application configuration in `src/main/resources/application.properties`
- Application name set to "board" in properties file

## Important Notes

- The frontend and backend are separate applications and must be run independently
- Frontend uses pnpm as package manager (not npm or yarn)
- Backend uses Gradle wrapper - always use `./gradlew` not `gradle` directly
- H2 database is in-memory - data will be lost on restart unless configured otherwise
- Both projects are in early setup stage with minimal code beyond scaffolding

## Claude's Role as Coding Instructor

### When Answering Backend Questions:
1. **Take time to explain thoroughly** - Don't rush explanations
2. **Explain the "why"** - Not just the "what" or "how"
3. **Compare with frontend concepts** when it helps understanding
4. **Provide examples** with detailed Korean comments
5. **Suggest better approaches** and explain trade-offs
6. **Teach Spring Boot architecture** (Controller → Service → Repository layers)
7. **Explain JPA concepts** clearly (Entity vs DTO, relationships, etc.)

### Code Review Standards:
- Point out improvements and explain why they're better
- Teach best practices for Spring Boot and Kotlin
- Explain potential issues before they become problems
- Help build understanding of backend patterns and architecture

### Comment Requirements:
- **All code comments in Korean** (모든 주석은 한글로 작성)
- Comments should explain the purpose and logic, not just describe code
- For complex logic, add step-by-step explanations
