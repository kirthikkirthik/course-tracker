# Antigravity Online Course Tracker - Comprehensive Project Specification

## 1. Executive Summary
The **Antigravity Online Course Tracker** is a premium, production-ready web application designed for lifelong learners to manage and visualize their educational progress across multiple platforms. Built with a modern tech stack featuring **React 19**, **Vite**, and **Firebase**, the application provides a high-fidelity user interface based on glassmorphic design principles, offering real-time data synchronization and a gamified achievement system.

---

## 2. Project Vision & Objectives
### 2.1 The Problem
In the era of MOOCs (Massive Open Online Courses), students often struggle to maintain a unified view of their progress. Data is fragmented across platforms like Coursera, Udemy, and edX, leading to "learning fatigue" and a lack of motivation.

### 2.2 The Solution
Our application serves as a centralized hub where users can:
- Track progress for any course manually.
- Visualize their learning consistency through interactive charts.
- Stay motivated via a milestone-based badge system.
- Access their data securely from any device.

---

## 3. Core Features
### 3.1 Authentication & Security
- **Firebase Auth Integration**: Secure login and signup using email/password.
- **Protected Routing**: The dashboard and progress features are gated behind a robust authentication layer.
- **Session Management**: Automatic persistence of user sessions via Firebase's underlying SDK.

### 3.2 Real-time Dashboard
- **Dynamic Stats Overview**: Instant calculation of average progress, total courses, and completion counts.
- **Glassmorphic UI**: High-end visual aesthetics using backdrop-filters, subtle borders, and vibrant gradients.

### 3.3 Course Management
- **Course Grid**: A responsive grid layout that adapts to all screen sizes.
- **Progress Slider**: An intuitive range input allowing users to update their progress in real-time.
- **Real-time Sync**: Updates made on one device are instantly reflected across all open sessions via Firestore listeners.

### 3.4 Data Visualization
- **Activity Chart**: Powered by `Chart.js`, this component displays a 7-day rolling average of learning progress.
- **Trend Analysis**: Visual indicators of growth and stagnation.

### 3.5 Gamification (Badge System)
A 4-tier achievement system to reward consistency:
- **Starter (25%)**: Awarded for beginning a new subject.
- **Consistent (50%)**: Awarded for reaching the halfway mark.
- **Expert (75%)**: Awarded for entering the final stretch.
- **Master (100%)**: Awarded upon course completion.

---

## 4. Technical Stack
### 4.1 Frontend Framework
- **React 19**: Leveraging the latest features for performance and developer experience.
- **Vite**: Ultra-fast build tool and dev server.

### 4.2 State Management
- **Context API**: Utilized for both Authentication (`AuthContext`) and Progress Tracking (`ProgressContext`).
- **Hooks**: Custom `useAuth` and `useProgress` hooks for clean, reusable logic.

### 4.3 Backend Services
- **Firebase Firestore**: A NoSQL document database for storing course data.
- **Firebase Authentication**: Managed user accounts.

### 4.4 Styling & Motion
- **CSS3 Utility Classes**: A custom-built design system with responsive grid and flex utilities.
- **Framer Motion**: Smooth entry animations and layout transitions.
- **Lucide React**: A comprehensive library of lightweight icons.

---

## 5. System Architecture
### 5.1 Directory Structure
```text
src/
├── components/          # Reusable UI elements
│   ├── BadgeSystem.jsx  # Gamification logic
│   ├── CourseList.jsx   # Grid of course cards
│   ├── ProgressChart.jsx # Data visualization
│   └── ProgressBar.jsx  # Visual progress indicator
├── context/             # Global state providers
│   ├── AuthContext.jsx  # User session management
│   └── ProgressContext.jsx # Firestore data management
├── pages/               # Top-level view components
│   ├── Dashboard.jsx    # Primary user interface
│   ├── Home.jsx         # Marketing landing page
│   └── Login.jsx        # Auth entry point
├── firebase.js          # Service configuration
├── App.jsx              # Main routing & layout
└── index.css            # Global design tokens
```

### 5.2 Data Flow
1. **Authentication**: `AuthContext` listens to Firebase Auth state changes.
2. **Data Fetching**: `ProgressContext` triggers a Firestore query whenever a user logs in.
3. **Real-time Updates**: Firestore `onSnapshot` updates the React state instantly when data changes on the server.
4. **Component Rendering**: Components consume the state via custom hooks and re-render only when relevant data changes.

---

## 6. Data Models
### 6.1 User Collection
- **Path**: `users/{uid}`
- **Metadata**: Created date, display name (optional).

### 6.2 Course Sub-collection
- **Path**: `users/{uid}/courses/{courseId}`
- **Schema**:
```json
{
  "id": "string",
  "title": "string",
  "instructor": "string",
  "progress": "number (0-100)",
  "history": "array[number] (7 elements for chart)"
}
```

---

## 7. Design System
### 7.1 Color Palette
- **Primary**: `#6366f1` (Indigo)
- **Secondary**: `#a855f7` (Purple)
- **Background**: `#0f172a` (Slate-900)
- **Surface**: `#1e293b` (Slate-800)
- **Text**: `#f8fafc` (Slate-50)

### 7.2 Typography
- **Primary Font**: 'Outfit' (Sans-serif)
- **Heading Scale**: Dynamic scaling using `clamp()` for responsive text.

---

## 8. Responsive Implementation
The application employs a "Mobile-First" approach:
- **Mobile (< 768px)**: Single column layouts, hidden non-essential text, stacked navigation elements.
- **Tablet (768px - 1024px)**: Multi-column grids for stats, refined padding.
- **Desktop (> 1024px)**: 2-column dashboard layout (Main content + Sidebar).

---

## 9. Installation & Setup
### 9.1 Prerequisites
- Node.js (v18+)
- npm or yarn

### 9.2 Steps
1. Clone the repository.
2. Run `npm install`.
3. Create a `.env` file with your Firebase configuration.
4. Run `npm run dev` to start the local development server.

---

## 10. Performance Optimization
- **Code Splitting**: Routes are managed via `react-router-dom`.
- **Memoization**: Context providers prevent unnecessary re-renders.
- **Lightweight Icons**: Lucide-react ensures a small bundle size.
- **Asset Optimization**: Vite handles tree-shaking and minification out of the box.

---

## 11. Security Considerations
- **Firestore Rules**: All data is protected such that users can only read/write their own sub-collections.
- **Environment Variables**: Sensitive Firebase keys are managed via environment variables.
- **HTTPS**: Deployment is expected on SSL-enabled hosting (e.g., Vercel or Netlify).

---

## 12. Quality Assurance
- **Cross-Browser Testing**: Verified on Chrome, Firefox, Safari, and Edge.
- **Mobile Validation**: Responsive design tested on iOS and Android viewports.
- **State Integrity**: Rigorous testing of the Context API's ability to handle rapid Firestore updates.

---

## 13. Accessibility (a11y)
- **Semantic HTML**: Proper use of `nav`, `main`, `section`, and `header` tags.
- **Aria Labels**: All interactive elements are descriptive for screen readers.
- **Contrast Ratios**: Verified text contrast against dark backgrounds for high readability.

---

## 14. Deployment Strategy
- **Continuous Integration**: GitHub Actions for linting and building.
- **Hosting**: Recommended deployment on Vercel for seamless Vite integration.
- **Environment Management**: Separate staging and production Firebase projects.

---

## 15. User Guide
1. **Landing Page**: View product benefits and click "Get Started".
2. **Login/Register**: Create an account to begin tracking.
3. **Dashboard**: View your current course load and aggregate stats.
4. **Updating Progress**: Use the sliders on each course card to reflect your learning.
5. **Analyzing Progress**: Check the "Weekly Activity" chart to see your 7-day trend.

---

## 16. Maintenance & Support
- **Issue Tracking**: Managed via GitHub Issues.
- **Documentation**: This document serves as the primary technical reference.
- **Bug Fixes**: Priority given to authentication and data persistence issues.

---

## 17. Future Roadmap
- **Social Features**: Compare progress with friends.
- **Automated Imports**: Integration with Udemy/Coursera APIs.
- **AI Tutoring**: Integrated chat assistant to help with course material.
- **Notes System**: Built-in markdown editor for taking course notes.

---

## 18. Conclusion
The Antigravity Online Course Tracker represents the pinnacle of modern educational tooling. By combining high-end design with robust backend services, it provides a tool that is not only functional but also a joy to use, ultimately helping students achieve their educational goals more effectively.

---

## 19. Appendices
- **Appendix A**: Full Dependency List
- **Appendix B**: Styling Token Reference
- **Appendix C**: Troubleshooting Common Setup Issues

---

## 20. Legal & Licensing
- **License**: MIT
- **Copyright**: © 2026 Antigravity Inc. All rights reserved.
