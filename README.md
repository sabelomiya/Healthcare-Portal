Nuraxi Healthcare Portal
A production-ready clinician-patient portal built with Next.js, Firebase, and TypeScript.

Quick Start
Prerequisites

Node.js 16.x or higher
npm 8.x or higher
Git
Firebase account (free tier works)

1. Clone the Repository
bashgit clone https://github.com/sabelomiya/Healthcare-Portal.git
cd nuraxi-healthcare-portal
2. Install Dependencies
bashnpm install
This will install all required packages including:

Next.js
React
Firebase SDK
TailwindCSS
shadcn/ui
D3.js
And other dependencies listed in package.json

3. Configure Firebase
Create a .env file in the root directory:
bashtouch .env
Add your Firebase credentials:
envNEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
To get these values:

Go to Firebase Console
Create a new project
Go to Project Settings → General
Scroll to "Your apps" and select the web app
Copy the config values

Important: Enable Google Sign-in in Firebase Console:

Go to Authentication → Sign-in method
Enable "Google"
Add your domain(s) to authorized domains

4. Run Development Server
bashnpm run dev
The application will start at http://localhost:3000
Open your browser and navigate to the URL. You should see the sign-in page.
5. Build for Production
bashnpm run build
This creates an optimized production build in the .next directory.
6. Run Production Build
bashnpm run start
The application will run on http://localhost:3000 in production mode.
Project Structure
nuraxi-health-portal/
├── app/
│   ├── api/ai/route.ts              # AI Assistant API
│   ├── dashboard/
│   │   ├── page.tsx                 # Main dashboard
│   │   ├── layout.tsx               # Dashboard layout
│   │   ├── assistant/page.tsx       # AI chat page
│   │   └── patients/page.tsx        # Patient lookup
│   ├── signin/page.tsx              # Sign in page
│   ├── layout.tsx                   # Root layout
│   ├── page.tsx                     # Home page
│   └── globals.css                  # Global styles
├── components/
│   ├── ui/                          # shadcn/ui components
│   ├── BioMetricChart.tsx           # D3 chart
│   ├── Header.tsx                   # Top navigation
│   ├── Sidebar.tsx                  # Left sidebar
│   ├── ProtectedRoute.tsx           # Auth guard
│   └── ThemeProvider.tsx            # Dark mode
├── contexts/
│   └── AuthContext.tsx              # Firebase auth
├── hooks/
│   └── useRole.ts                   # Role management
├── lib/
│   ├── firebase.ts                  # Firebase config
│   └── utils.ts                     # Utilities
├── .env.local                       # Environment variables
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
└── tailwind.config.js               # TailwindCSS config
Available Scripts
bash# Development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Lint code
npm run lint

# Format code (if configured)
npm run format
Features

Authentication: Google Sign-in with Firebase
Role-Based Access: Switch between Patient and Clinician roles
Dashboard: Biometric tracking with charts
AI Assistant: Health Q&A with chat history
Patient Lookup: Clinician-only search
Dark Mode: Light and dark theme toggle
Responsive Design: Mobile-friendly UI
Type Safe: Full TypeScript implementation

Usage
Sign In

Click "Sign in with Google"
Select your Google account
You'll be redirected to the dashboard

Switch Roles

Open the sidebar
Select "Patient" or "Clinician" from the dropdown
Navigation changes based on role

Patient Role

View your biometric dashboard with real-time data
Interact with charts and date range filters
Ask health questions to the AI assistant
View chat history

Clinician Role

View patient dashboard
Access "Patient Lookup" to search patients
Filter by name, email, or condition
View patient status and last visit date
Use AI assistant for health queries

AI Assistant

Go to "AI Assistant" page
Type a health question
Click send or press Enter
View the assistant's response
Chat history is saved automatically

Environment Variables
All variables use NEXT_PUBLIC_ prefix because they're client-side Firebase keys (not secrets).
VariableDescriptionNEXT_PUBLIC_FIREBASE_API_KEYFirebase API keyNEXT_PUBLIC_FIREBASE_AUTH_DOMAINFirebase auth domainNEXT_PUBLIC_FIREBASE_PROJECT_IDFirebase project IDNEXT_PUBLIC_FIREBASE_STORAGE_BUCKETFirebase storage bucketNEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_IDFirebase messaging senderNEXT_PUBLIC_FIREBASE_APP_IDFirebase app ID
Troubleshooting
"Module not found" errors
bash# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
"Firebase configuration not found"

Verify .env exists in root directory
Check all Firebase variables are set correctly
Restart the dev server: npm run dev

"Sign in not working"

Check Firebase Console → Authentication → Google is enabled
Verify your domain is in authorized domains
Check browser console for Firebase errors
Ensure .env has correct Firebase keys

Port 3000 already in use
bash# Use a different port
npm run dev -- -p 3001
Charts not displaying

Verify D3.js is installed: npm list d3
Check browser console for errors
Clear browser cache and reload

Deployment
Deploy to Vercel (Recommended)
bashnpm install -g vercel
vercel
Follow the prompts and add environment variables in Vercel dashboard.
Deploy to Other Platforms

Build the application: npm run build
Deploy the .next folder
Set environment variables on the hosting platform
Point to the start command: npm run start

Browser Support

Chrome/Edge (latest 2 versions)
Firefox (latest 2 versions)
Safari (latest 2 versions)
Mobile browsers (iOS Safari 12+, Chrome Android)

Tech Stack

Frontend: Next.js 14+, React 18+, TypeScript
Authentication: Firebase v9
Styling: TailwindCSS, shadcn/ui
Charts: D3.js
State Management: React Context
Deployment: Vercel, Docker

Performance

Optimized bundle size (~300KB JS)
Code splitting per route
Image optimization with Next.js
CSS purging with TailwindCSS
60fps animations

Accessibility

Semantic HTML
ARIA labels
Keyboard navigation
Focus indicators
Dark mode support
Color contrast ≥ 4.5:1

Security

HTTPS enforced
Firebase authentication
No sensitive data in storage
Input validation on all endpoints
CORS configured

Next Steps
After running successfully, explore:

Dashboard: View biometric data and charts
AI Assistant: Try asking health questions
Patient Lookup (Clinician): Search for patients
Dark Mode: Toggle theme in header
Role Switch: Change between Patient/Clinician

Support & Documentation

Next.js Documentation
Firebase Documentation
TailwindCSS Documentation
D3.js Documentation

License
This project is proprietary software for Nuraxi.
Contributing
When contributing:

Use TypeScript with strict mode
Follow existing code style
Add error handling
Test on multiple devices
Update documentation