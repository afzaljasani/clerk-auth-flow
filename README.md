# Clerk Authentication Flow

A complete authentication flow implementation using Clerk with Next.js 14, TypeScript, and Tailwind CSS. This project includes user sign-up, email verification, profile completion, and organization management.

## Features

- ✅ User authentication with Clerk (Email/Password and Google OAuth)
- ✅ Email verification flow
- ✅ Profile completion (Birth date, City, State)
- ✅ Organization creation and management
- ✅ Team member invitations
- ✅ Protected routes with middleware
- ✅ Modern UI with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Clerk account (sign up at [clerk.com](https://clerk.com))

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up Clerk:**
   - Go to [Clerk Dashboard](https://dashboard.clerk.com)
   - Create a new application
   - Enable the following:
     - Email/Password authentication
     - Google OAuth provider
     - Organizations feature
   - Copy your API keys

3. **Configure environment variables:**
   - Copy `.env.local.example` to `.env.local`
   - Fill in your Clerk keys:
     ```env
     NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
     CLERK_SECRET_KEY=sk_test_...
     ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
clerk-auth-flow/
├── app/
│   ├── (auth)/              # Public auth routes
│   │   ├── sign-up/         # Sign up page
│   │   ├── sign-in/         # Sign in page
│   │   └── verify-email/    # Email verification
│   ├── (dashboard)/         # Protected dashboard routes
│   │   ├── complete-profile/ # Profile completion
│   │   ├── organization/    # Organization management
│   │   │   ├── create/      # Create organization
│   │   │   ├── join/        # Join organization
│   │   │   └── invite/      # Invite teammates
│   │   └── workspace/       # Main workspace
│   ├── api/                 # API routes
│   │   ├── user/            # User metadata updates
│   │   └── organization/    # Organization invitations
│   ├── layout.tsx           # Root layout with ClerkProvider
│   └── page.tsx             # Landing page
├── lib/
│   ├── clerk.ts             # Clerk utility functions
│   └── utils.ts             # General utilities
└── middleware.ts            # Route protection

```

## Authentication Flow

1. **Landing Page** (`/`) - Welcome page with sign up/sign in options
2. **Sign Up** (`/sign-up`) - User registration (Email or Google OAuth)
3. **Email Verification** (`/verify-email`) - For email sign-ups only
4. **Profile Completion** (`/complete-profile`) - Collect birth date, city, state
5. **Organization Setup** (`/organization`) - Choose to create or join
6. **Create/Join Organization** - Set up organization membership
7. **Invite Teammates** (optional) - Send invitations
8. **Workspace** (`/workspace`) - Final destination showing user and org info

## Clerk Configuration

Make sure to configure the following in your Clerk Dashboard:

1. **Authentication Methods:**
   - Email/Password: Enabled
   - Google OAuth: Enabled and configured

2. **Email Verification:**
   - Set to required for email sign-ups

3. **Organizations:**
   - Enable Organizations feature
   - Configure roles if needed (Admin, Member, etc.)

4. **Redirect URLs:**
   - After sign up: `/complete-profile`
   - After sign in: `/complete-profile`

## Environment Variables

Required environment variables (add to `.env.local`):

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/complete-profile
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/complete-profile
```

## User Metadata

The application stores the following in Clerk's `publicMetadata`:

```typescript
{
  birthDate: string;  // ISO date string
  city: string;
  state: string;
}
```

## Route Protection

- **Public routes:** `/`, `/sign-up`, `/sign-in`, `/verify-email`
- **Authenticated routes:** All routes under `(dashboard)`
- **Organization-required:** `/workspace` requires organization membership

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Clerk** - Authentication and user management
- **Tailwind CSS** - Styling
- **React** - UI library

## License

MIT

