# CodeArena - Competitive Programming Platform

A comprehensive competitive programming platform built with React, TypeScript, and Tailwind CSS. Inspired by Codeforces, this application provides a complete ecosystem for solving algorithmic problems, participating in contests, and tracking progress.

## Features

### 🏠 Landing Page
- Hero section with platform statistics
- Top coders leaderboard
- Upcoming contests showcase
- Call-to-action for registration

### 👤 User Dashboard
- Personal rating history with interactive charts
- Problems solved breakdown by category
- Recommended practice problems based on rating
- Upcoming contests with quick registration

### 📚 Problem Archive
- Comprehensive problem database
- Advanced filtering by difficulty, tags, and search
- Problem metadata (time limit, memory limit, solve count)
- Difficulty badges (Easy, Medium, Hard)

### 💻 Problem Solving Interface
- Split-screen layout (problem statement + code editor)
- Monaco Editor integration with syntax highlighting
- Multiple language support (C++, Python, Java, JavaScript)
- Sample test cases with copy functionality
- Real-time code submission

### 📊 Submissions Tracking
- Live submission status updates
- Real-time verdict display (AC, WA, TLE, MLE, CE, RE)
- Auto-refresh functionality
- Filter by user submissions
- Execution time and memory usage

### 🏆 Contests
- Upcoming and past contests listing
- Contest registration system
- Live contest dashboard with countdown timer
- Problem list with points and statistics
- Contest announcements and rules

### 📈 Live Leaderboard
- Real-time contest standings
- Problem-wise score breakdown
- Penalty time tracking
- Medal indicators for top 3 participants
- Scrollable table for large participant counts

### 🎨 Design System
- **Brand Colors:**
  - Primary: #1E56A0 (Navy Blue)
  - Secondary: #4C84C3 (Slate Blue)
  - Accent: #FF6B6B (Coral Red)
- **Status Colors:**
  - Success (AC): #10B981 (Green)
  - Error (WA/CE): #EF4444 (Red)
  - Warning (TLE/MLE): #F59E0B (Amber)
  - Info (Running): #3B82F6 (Blue)
- **Typography:**
  - Body: Inter
  - Code: JetBrains Mono
- **Dark Mode Support**

## Technical Implementation

### Architecture
- **React Router** for navigation with data mode pattern
- **Recharts** for rating visualization
- **Monaco Editor** for code editing
- **date-fns** for date formatting
- **Tailwind CSS v4** for styling

### Accessibility
- WCAG AA compliant
- Semantic HTML structure
- Proper ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly

### Components
- Reusable UI components
- Status and difficulty badges
- Responsive header with theme toggle
- Data tables with filtering and sorting
- Interactive charts and graphs

### Pages
1. Landing Page (`/`)
2. Registration (`/register`)
3. User Dashboard (`/dashboard`)
4. Problem Archive (`/problems`)
5. Problem Solving (`/problems/:id`)
6. Submissions (`/submissions`)
7. Contests List (`/contests`)
8. Contest Dashboard (`/contests/:id`)
9. Live Leaderboard (`/leaderboard`)

## Mock Data
The application uses comprehensive mock data to simulate:
- User profiles and ratings
- Problem database with metadata
- Contest schedules
- Submission history
- Rating progression
- Leaderboard standings

## Engineering Best Practices
- Clean, maintainable code structure
- Reusable component architecture
- Semantic HTML
- Flexbox/Grid layouts (no absolute positioning)
- Type-safe with TypeScript
- Responsive design
- Performance optimized

## Getting Started
The application is ready to run. Simply navigate through the different routes to explore the full functionality of the competitive programming platform.

## Future Enhancements
- Backend integration with online judge system
- Real-time WebSocket updates for live contests
- User authentication and session management
- Problem submission and testing infrastructure
- Social features (comments, discussions, blogs)
- Advanced statistics and analytics
- Email verification system
