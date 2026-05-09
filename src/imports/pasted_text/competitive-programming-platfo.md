Build this following engineering best practices:
— Write all code to WCAG AA accessibility standards
— Create and use reusable components throughout
— Use semantic HTML and proper component architecture
Avoid absolute positioning; use flexbox/grid layouts
— Build actual code components, not image SVGs
— Keep code clean, maintainable, and welt—structured
I need you to build a complete application. Here's everything:

**Project Overview:**

Building a competitive programming platform like Codeforces is a fantastic, complex project. It requires solid system analysis, a well-structured database, and a highly intuitive user interface.

To help you design the UI in Figma and eventually build the app, here is a comprehensive, step-by-step workflow broken down by user roles, core modules, and detailed user journeys.

Phase 1: Identify the Actors (User Roles)
Before drawing any screens, you need to define who is using the system.

Competitor/Regular User: Participates in contests, solves practice problems, reads editorials, and interacts on the forum.

Problem Setter/Author: Creates problems, writes test cases, and authors editorials.

Administrator: Manages user roles, oversees server health, handles disputes, and schedules official contests.

Phase 2: Core Modules Map
Your app and website will need the following primary modules to function:

Authentication & Profile: Login, registration, rating history, submission history.

The Arena (Contest Module): Live contest dashboard, countdowns, real-time leaderboards.

Problem Archive: Categorized problems with tags (DP, Graph, Greedy, Math), difficulty ratings, and sorting.

Online Judge (The Core Engine): The backend system that takes code, compiles it, runs it against hidden test cases, and returns a verdict (AC, WA, TLE, MLE, CE).

Social/Community: Blogs, comments, and direct messaging.

Phase 3: Detailed User Workflows (For UI/UX Design)
Here is the exact flow of screens and actions you need to design in Figma.

1. Registration & Onboarding Flow
Screen 1: Landing Page. Clear call to action (CTA) to "Join the Arena." Displays current top coders and upcoming contests.

Screen 2: Registration. Fields for Username, Email, Password, Institution/University, and Country.

Screen 3: Email Verification. OTP or link confirmation.

Screen 4: Initial Setup. Asking the user for their primary programming language (C++, Java, Python) to personalize the default code editor.

2. The Dashboard (The screen we visualized earlier)
User Action: Logs in.

UI Elements Needed: * Current Global Rank & Rating (with a graph showing progress over time).

Number of problems solved (pie chart broken down by tags like Graph, DP, etc.).

A list of "Upcoming Contests" with a quick "Register" button.

A "Recommended Practice Problems" section tailored to their current rating.

3. Problem Solving Flow (The most critical UI)
This requires a seamless transition from reading to coding.

Step 1: Problem Archive Screen. User filters problems by tag (e.g., "Algorithms") or difficulty.

Step 2: Problem Statement Screen. * Left/Top: Title, Time Limit, Memory Limit, standard input/output descriptions, the problem narrative, and sample test cases.

Right/Bottom: An integrated code editor (like Monaco Editor).

Step 3: Submission Action. User writes code, selects the language from a dropdown, and clicks "Submit."

Step 4: Status Screen. The user is redirected to a "My Submissions" table. The status shows "In Queue" -> "Running on Test 1..." -> Final Verdict (e.g., Accepted in green or Wrong Answer in red).

4. The Live Contest Flow
Pre-Contest: User clicks an upcoming contest and hits "Register." A countdown timer appears on their dashboard.

Contest Start: The timer hits zero. The page auto-refreshes to show the Contest Dashboard containing problems A, B, C, D, etc.

Solving: User clicks Problem A. The UI is locked down (minimal distractions).

Live Leaderboard (Standings): User clicks the "Standings" tab. This UI needs a complex data table showing ranks, points per problem, penalty times, and successful hacks (if you implement a hacking phase like Codeforces). It must update in real-time.

Phase 4: Design & Prototyping Strategy (Your Next Steps in Figma)
Since you have an eye for design and experience with vector tools like Illustrator, you can translate this workflow into a highly polished Figma prototype.

Wireframing (Low Fidelity): Start by drawing the basic skeletal structure of these screens. Focus on layout and spacing. Make sure your wireframes use clean, straight, solid lines to clearly delineate different sections like the sidebar, header, and main content area.

Database Schema (Mental Model): While designing, keep the backend in mind. You'll eventually need tables for Users, Problems, Contests, and Submissions. Designing the UI is easier when you know exactly what data needs to be pulled via SQL.

High-Fidelity Design: Apply your typography, color palette (e.g., Codeforces uses distinct colors for different user ratings: gray, green, cyan, blue, violet, orange, red), and interactive components (hover states on buttons).

Prototyping: Link the "Submit" button to the "Status" screen, and the "Register" button to a "Registered" state to simulate the app's feel.


**ALL PAGES & DETAILED SPECIFIACTIONS:**


Designing a comprehensive platform like this requires meticulous system analysis and structured layouts. To ensure your wireframes and final Figma prototypes are clear, we will focus on distinct, solid layout structures with straight lines—avoiding overly soft or ambiguous boundaries—to clearly separate functions.

Here is the complete, detailed UI/UX breakdown for every page of the workflow.

1. Landing Page
What does this page accomplish? It acts as the storefront. It converts visitors into registered users and showcases the platform's active community and upcoming events.

Layout Structure: * Header: Top navigation bar (Logo, Login/Register links).

Hero Section: Center stage for the main value proposition.

Main Content: Split into two rigid columns (Top Coders on the left, Upcoming Contests on the right).

Footer: Copyright, Terms of Service, Privacy Policy, Contact.

Key Components: Hero banner, Call to Action (CTA) buttons, Leaderboard preview card, Contest list card.

Interactive Elements: "Join the Arena" / "Register" buttons, links to public user profiles, links to active public contests.

Navigation: The entry point of the site. Navigates to Registration, Login, or public Contest pages.

Content: Welcome text, platform features, a table of the top 10 ranked users globally, and a list of the next 3 upcoming contests.

States: Loading (skeleton text for dynamic data like top coders), Error (failed to fetch live data).

2. Registration & Onboarding Page
What does this page accomplish? Handles account creation and captures the user's initial setup preferences.

Layout Structure: A single, centered main content area (Card style) against a clean, distraction-free background.

Key Components: Form input fields, Dropdowns, Progress indicator (e.g., Step 1: Account, Step 2: Details), Submit button.

Interactive Elements: Form input typing, "Next" button, "Verify Email" CTA, Language selection dropdown.

Navigation: Reached from the Landing Page. Navigates to the Dashboard upon successful completion.

Content: Form labels (Username, Email, Password, University/Institution, Country, Primary Programming Language), Terms of Service checkbox.

States: Empty (blank form), Active (user typing), Error (invalid email format, username already taken), Loading (submitting data to the database), Success (verification email sent message).

3. User Dashboard (Profile/Home)
What does this page accomplish? It is the user's central hub to track their rating progress, see upcoming events, and navigate the platform.

Layout Structure: * Header: User profile icon, notifications.

Left Sidebar: Navigation links (Dashboard, Problemset, Contests, Submissions).

Main Content Area: A grid layout with distinct, straight-edged panels separating different data widgets.

Key Components: Rating Graph (Line chart), Stats Cards (Current rating, max rating, solved problems count), Upcoming Contests list, Recommended Practice Problems list.

Interactive Elements: Links clicking through to specific problems, "Register" buttons for contests, Profile edit button.

Navigation: The default page after logging in. Links to the Problem Archive, Contests, or specific Submissions.

Content: User avatar, handle, rating number, rank title (e.g., "Expert" or "Grandmaster"), a pie chart of solved problem tags, and dates/times for upcoming contests.

States: Loading (skeleton screens for charts and lists), Empty (no problems solved yet—showing a prompt to start), Error (data fetch failure).

4. Problem Archive (Problem Set)
What does this page accomplish? Allows users to browse, filter, and select coding problems to solve from the entire historical database.

Layout Structure: * Header and Left Sidebar (consistent with the Dashboard).

Main Content: A top control bar for filters, sitting squarely above a large, paginated data table.

Key Components: Search bar, Dropdown filters (Difficulty level, Tags like DP, Graph, Greedy), Data Table, Pagination controls.

Interactive Elements: Clicking column headers to sort (e.g., by difficulty or solve count), selecting tags to filter the list, clicking a problem name to open it.

Navigation: Accessed from the Sidebar. Navigates directly to the Problem Statement page.

Content: List of problems (e.g., "A. Two Sum", "B. Maximum Subarray"), tags associated with each problem, and the number of users who have successfully solved it.

States: Loading (table rows skeleton), Empty (no problems match the applied filters), Error.

5. Problem Statement (Solving Page)
What does this page accomplish? This is the core functional page where users read the problem, write their code, and submit their solution.

Layout Structure: A split-screen layout. Use a rigid, solid vertical dividing line to separate the two areas.

Left Panel: Scrollable problem description.

Right Panel: Sticky code editor.

Header: Contains a timer if accessed during a live contest.

Key Components: Typography-heavy text blocks, Copy-to-clipboard buttons for sample inputs/outputs, integrated Code Editor component (like Monaco), Language selector dropdown, "Submit" button.

Interactive Elements: Copying test cases, typing in the editor, changing the programming language, submitting code, toggling dark/light mode specifically for the editor.

Navigation: Reached from the Archive or Contest page. Navigates to the Status/Submissions Page upon clicking Submit.

Content: Problem title, Time Limit (e.g., 1.0s), Memory Limit (e.g., 256MB), the problem narrative, Input/Output specifications, Sample Test Cases, and the user's code.

States: Empty (blank editor or default language boilerplate), Loading (disabling the submit button while sending code), Error (submission failed to reach the server).

6. Status / Submissions Page
What does this page accomplish? Tracks the real-time execution status and history of code submissions for all users or the individual user.

Layout Structure: * Header and Left Sidebar.

Main Content Area: A full-width data table.

Key Components: Live-updating Data Table, Auto-refresh toggle switch, Filter bar.

Interactive Elements: Clicking a submission ID to view the specific code (if permissions allow), filtering the table by specific users, languages, or problem names.

Navigation: Auto-redirected here after submitting code, or accessed via the Sidebar.

Content: Columns for Submission ID, Time, User Handle, Problem Name, Language, Verdict, Execution Time, and Memory Used.

States: Loading (fetching history), Active/Polling (the verdict cell dynamically changing from "In Queue" to "Running on test 3..." to a green "Accepted" or red "Wrong Answer"), Empty (no submissions found).

7. Live Contest Dashboard
What does this page accomplish? Serves as the main hub during an active competition, locking the user into the current event.

Layout Structure: * Header: Prominent countdown timer.

Main Content Area: List of contest problems.

Right Panel: Contest announcements, clarifications, and rules.

Key Components: Countdown Timer component, Problem List Table, Announcement alert boxes.

Interactive Elements: Clicking problems to begin solving, reading announcements, clicking the tab to view Standings.

Navigation: Accessed from the Dashboard when the contest timer hits zero. Navigates to the Problem Statement or the Live Leaderboard.

Content: Contest Name, Time Remaining, Problem Letters/Names (A, B, C, D), points associated with each problem, global announcements (e.g., "Test case updated for Problem C").

States: Pre-contest (page is locked, showing only the ticking timer), Active (links are clickable), Ended (read-only mode), Loading.

8. Live Leaderboard (Standings)
What does this page accomplish? Shows the real-time rankings of all competitors during and after a contest.

Layout Structure: A dedicated page prioritizing data width.

Header with contest info.

Main Content: A massive, horizontally scrollable data table.

Key Components: Complex Data Table (Sticky first column for rank and username, scrolling columns for individual problems), Search bar.

Interactive Elements: Hovering over specific scores to see submission time and penalty details, pagination, searching for a specific username to see their rank.

Navigation: Accessed via a tab switch from the Live Contest Dashboard.

Content: Ranks (1, 2, 3...), User Handles, Total Score, and individual problem score cells (e.g., "+ (1)" indicating solved with 1 penalty attempt, or "-2" indicating two failed attempts).

States: Loading (skeleton table), Active (cells flashing green or red as live updates are pushed from the server via WebSockets).


**DESIGN SYSTEM:**


Here is a comprehensive design system tailored specifically for your competitive programming platform. This guide is built on a clean, modern aesthetic that prioritizes readability for long coding sessions and uses sharp, rigid structures to keep the data heavy interfaces organized.

1. Color Palette
A tech-focused palette using a deep blue foundation, ensuring high contrast for problem reading and clear color coding for coding verdicts.

Brand Colors

Primary Color: #1E56A0 (A strong, dependable navy blue. Use for primary navigation, main branding, and active states).

Secondary Color: #4C84C3 (A softer slate blue. Good for secondary buttons, active tab underlines, and less dominant UI elements).

Accent Color: #FF6B6B (A vibrant coral/red-orange. Use sparingly to draw attention to primary calls to action like "Register for Contest" or "Submit Code").

Background Colors

Light Mode:

Base Background: #F8FAFC (Very light gray/blue, reduces eye strain compared to pure white).

Surface/Card Background: #FFFFFF (Pure white for dashboards and problem containers to stand out).

Dark Mode (Essential for coding platforms):

Base Background: #0F172A (Deep slate night).

Surface/Card Background: #1E293B (Slightly lighter slate to separate containers from the background).

Text Colors

Primary Text: #0F172A (Light mode) / #F8FAFC (Dark mode) — For headings and primary problem descriptions.

Secondary Text: #64748B (Light mode) / #94A3B8 (Dark mode) — For metadata, timestamps, and secondary table data.

Disabled Text: #CBD5E1 (Light mode) / #475569 (Dark mode) — For inactive tabs or exhausted dropdown options.

Status Colors (Crucial for Online Judges)

Success (Accepted - AC): #10B981 (Emerald Green)

Error (Wrong Answer - WA / Compilation Error - CE): #EF4444 (Solid Red)

Warning (Time Limit Exceeded - TLE / Memory Limit): #F59E0B (Amber/Orange)

Info (In Queue / Running): #3B82F6 (Bright Blue)

2. Typography
A dual-font system. A clean sans-serif for the platform UI, and a highly legible monospace font for code blocks and input/output data.

Font Families

Heading & Body: Inter (A highly legible, versatile geometric sans-serif perfect for dense data tables and UI elements).

Monospace: JetBrains Mono or Fira Code (Specifically designed for developers, featuring clear distinctions between similar characters like 0 and O, or l and 1).

Font Sizes (Base: 16px)

H1 (Page Titles - e.g., "Dashboard"): 32px

H2 (Section Titles - e.g., "Upcoming Contests"): 24px

H3 (Card/Widget Titles): 20px

Body (Main problem descriptions): 16px

Code block text: 14px or 15px (Slightly smaller than body text to fit more code on screen).

Small (Tags, metadata, footer): 14px

Micro (Badges, tooltips): 12px

Font Weights

Regular (400): Body text, standard table data, and code blocks.

Medium (500): Buttons, tabs, and table headers.

Bold (700): Page titles, user handles, and crucial problem constraints (e.g., Time Limit: 1.0s).

Line Heights

Headings: 120% (Keeps titles compact).

Body Text: 150% (Ensures comfortable reading for long problem narratives).

Code Blocks: 140% (Standard spacing for code editors).

3. Spacing System
To maintain those straight lines, solid wireframes, and sharp grid alignments across your complex dashboards, an 8-point grid system is highly recommended.

Define spacing scale (Base: 8px)

xs (Extra Small): 4px (Used for spacing between an icon and text, or tight list items).

sm (Small): 8px (Used for padding inside small buttons, or spacing between related inputs).

md (Medium - Base): 16px (Standard padding inside cards, standard margins between UI components).

lg (Large): 24px (Spacing between distinct widgets on the dashboard).

xl (Extra Large): 32px (Spacing between major page sections).

xxl (Double Extra Large): 48px or 64px (Top and bottom padding for landing page sections).