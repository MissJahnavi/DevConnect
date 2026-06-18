# DevConnect

DevConnect is a developer collaboration platform where people can post side projects, browse open projects looking for teammates, apply for specific roles, and manage the whole process — applications, acceptances, notifications — from a personal dashboard.

Think of it as a lightweight matchmaking layer for side projects: one person posts what they're building and what roles they need, other developers find it and apply, and the owner decides who joins the team.

## What it does

- **Accounts** — sign up and log in with email/password, GitHub, or Google
- **Profiles** — bio, skills, GitHub/portfolio links, avatar
- **Projects** — post a project with a description, tech stack, difficulty, status, and the roles you're looking for
- **Browse & filter** — search projects by keyword, tech stack, role, or status
- **Applications** — apply to a project with a chosen role and a short message; project owners accept or reject applicants
- **Saved projects** — bookmark projects you're interested in for later
- **Notifications** — get notified when someone applies to your project, or when your own application is accepted/rejected
- **Dashboard** — one place to see your projects, your applications, incoming applications, saved projects, and notifications

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | JavaScript |
| Database | MongoDB with Mongoose |
| Auth | NextAuth.js (Credentials, GitHub, Google) |
| Styling | Tailwind CSS |
| Password hashing | bcryptjs |

## Project structure

```
devconnect/
├── app/                      # Next.js App Router pages and API routes
│   ├── (auth)/                # Login and register pages
│   ├── api/                   # Backend API routes (auth, projects, applications, etc.)
│   ├── dashboard/             # Logged-in user's dashboard (projects, applications, saved, notifications)
│   ├── profile/                # Public profile pages + edit profile
│   ├── projects/               # Browse, create, view, and edit projects
│   ├── layout.js               # Root layout (navbar, footer, providers)
│   └── page.js                 # Landing page
├── components/                # Reusable UI building blocks, grouped by feature
├── lib/
│   ├── models/                  # Mongoose schemas: User, Project, Application, Notification
│   ├── auth.js                  # NextAuth configuration
│   ├── db.js                    # MongoDB connection helper
│   └── utils.js                 # Shared helper functions
├── middleware.js              # Route protection for logged-in-only pages
└── .env.example                # Template for required environment variables
```

## Requirements

- Node.js 18 or newer
- A MongoDB database (local install or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)
- (Optional) GitHub and/or Google OAuth app credentials, only needed if you want those login buttons to work

## Getting started locally

**1. Install dependencies**

```bash
npm install
```

**2. Set up environment variables**

Copy the example file and fill in your own values:

```bash
cp .env.example .env.local
```

| Variable | What it's for | Required? |
|---|---|---|
| `MONGODB_URI` | Connection string to your MongoDB database | Yes |
| `NEXTAUTH_SECRET` | Random secret used to encrypt sessions — generate with `openssl rand -base64 32` | Yes |
| `NEXTAUTH_URL` | The URL the app is running on (e.g. `http://localhost:3000`) | Yes |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | From a GitHub OAuth App | Only if using GitHub login |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | From a Google Cloud OAuth client | Only if using Google login |

You can skip the GitHub/Google variables entirely and just use email/password login — that flow works without any extra setup.

**3. Run the dev server**

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the app in development mode with hot reload |
| `npm run build` | Builds the app for production |
| `npm run start` | Runs the production build (run `build` first) |
| `npm run lint` | Runs ESLint over the codebase |

## How the core flow works

A user posts a project, listing the tech stack and the roles they need (e.g. "Backend", "ML Engineer"). Other users browse or search for projects, then apply to a specific role with a short message explaining why they're a good fit. The project owner sees incoming applications on their dashboard, with the applicant's profile info included, and can accept or reject each one. Accepting adds the applicant to the project's member list; either decision sends the applicant a notification. The applicant can also see this in the project page on their side.

## Notes before deploying

- `NEXTAUTH_URL` must match your actual deployed URL once live — some pages use it internally to fetch data
- Your MongoDB host (e.g. Atlas) needs to allow network connections from your deployment platform
- If using GitHub/Google login, each provider's OAuth app needs the production callback URL added (e.g. `https://yourdomain.com/api/auth/callback/github`)
