# Book Recommendation System

A modern, web application for browsing, rating, and reviewing books. Built with React, TypeScript, and Vite, this project demonstrates best practices in frontend development.

# Live App Link
https://book-recommendation-system-wheat.vercel.app

## Overview

This book recommendation system allows users to:
- Browse a curated collection of books from Google Books API
- Search books by title or author with real-time filtering
- View detailed information about each book
- Rate books on a scale of 1-5 stars
- Write and edit reviews for books
- Maintain user sessions with authentication

The application features a clean, intuitive interface with focus on performance and user experience.

## Tech Stack

### Core Technologies
- **React 19** - UI library
- **TypeScript** - Type-safe development with strict mode enabled
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing

### State Management & Data Fetching
- **Redux Toolkit** - Global state management for reviews and ratings
- **React Query (TanStack Query)** - Server state management and caching

### UI & Styling
- **SASS** - CSS preprocessor for maintainable styles
- **AG-Grid Community** - High-performance data grid for book listings
- **Tabler Icons** - Clean, consistent icon set
- **React Hot Toast** - Toast notifications for user feedback

### Code Quality
- **ESLint** - Code linting with TypeScript support
- **Prettier** - Code formatting

## Features Implemented

### ✅ Core Requirements

#### 1. User Authentication
- Login page with username and password fields
- Form validation with error feedback
- "Remember Me" checkbox functionality
- Credentials stored in localStorage (Remember Me) or sessionStorage
- Protected routes with authentication guard
- Password visibility toggle
- Logout functionality

#### 2. Book List
- Integration with Google Books API
- Display of 100 books across multiple genres (fiction, mystery, fantasy, thriller, romance)
- AG-Grid table with columns: Title, Author, Genre, Rating
- Dynamic search functionality for title and author
- Client-side pagination (20 books per page)
- Double-click on row to navigate to book details

#### 3. Review and Rating System
- Individual book detail pages with unique routes
- Book information display (title, author, description, genres, page count, publication date, language)
- Interactive 5-star rating system with hover effects
- Review modal for writing/editing reviews
- Reviews and ratings stored in Redux state
- State resets on page reload (as per requirements)
- User's ratings and reviews persist during session

### 🚀 Additional Features & Improvements

#### Performance Optimizations
- **Debounced Search** (200ms delay) - Reduces unnecessary re-renders while typing
- **React Query Caching** - API responses cached for 5 minutes
- **Memoized Components** - Optimized rendering with React.memo where appropriate

#### Enhanced User Experience
- **Toast Notifications** - Success/error feedback for user actions
- **Loading States** - Clear loading indicators during data fetching
- **Error Handling** - Comprehensive error states with user-friendly messages
- **Expandable Descriptions** - "Read More/Less" functionality for long book descriptions
- **Modal Interactions** - ESC key and overlay click to close modals
- **Password Toggle** - Show/hide password functionality

#### Code Quality & Architecture
- **TypeScript Enums** - For storage keys and other constants
- **Custom Hooks** - Reusable logic (e.g., `useAuth`)
- **Component Separation** - Well-organized component structure
- **Type Safety** - Comprehensive interfaces and types throughout
- **Accessibility** - ARIA labels, semantic HTML, keyboard navigation support
- **Clean File Structure** - Organized by feature and responsibility

#### Developer Experience
- **ESLint Configuration** - TypeScript-aware linting rules
- **Prettier Integration** - Consistent code formatting
- **Scripts for Formatting** - Easy code formatting commands

## Project Structure

```
src/
├── components/          # UI components
│   ├── AppLayout.tsx
│   ├── BookTable.tsx
│   ├── Button.tsx
│   ├── Header.tsx
│   ├── ProtectedRoute.tsx
│   ├── Rating.tsx
│   ├── ReviewModal.tsx
│   └── Search.tsx
├── constants/          # Application constants
│   └── storage.ts
├── hooks/             # Custom React hooks
│   └── useAuth.tsx
├── pages/             # Page components
│   ├── BookDetail.tsx
│   ├── BookList.tsx
│   └── Login.tsx
├── services/          # API services
│   └── bookService.ts
├── store/             # Redux store configuration
│   ├── hooks.ts
│   ├── reviewSlice.ts
│   └── store.ts
├── styles/            # SASS stylesheets
│   ├── App.scss
│   ├── BookDetail.scss
│   ├── BookList.scss
│   ├── Button.scss
│   ├── Header.scss
│   ├── Login.scss
│   ├── Rating.scss
│   ├── ReviewModal.scss
│   └── Search.scss
├── types/             # TypeScript type definitions
│   └── book.ts
├── App.tsx            # Root component
└── main.tsx           # Application entry point
```

## Setup and Installation

### Prerequisites
- Node.js (v18 or higher)
- npm package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd book-recommendation-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
npm run format:check # Check code formatting
```

## Usage Guide

### Login
1. Navigate to the application
2. Enter any username and password (demo authentication)
3. Check "Remember Me" to persist login across browser sessions
4. Click "Submit" to access the application

### Browsing Books
1. View the book collection in a paginated table
2. Use the search bar to filter by title or author
3. Navigate between pages using pagination controls
4. Double-click any book row to view details

### Rating and Reviewing
1. Double-click a book to open its detail page
2. Click on stars to rate the book (1-5 stars)
3. Click "Write a Review" to add your thoughts
4. Click "Edit Review" to modify existing reviews
5. Reviews are saved for the current session

### Logout
Click the "Logout" button in the header to end your session
