# Clerk Authentication Flow Project Plan

## Overview
This project implements a Clerk-based authentication flow with organization management, following the flowchart requirements.

## Flow Breakdown

### 1. Initial Entry
- **User visits website** → Landing/home page

### 2. Sign Up Process
- **View sign up page** → Sign up form/component
- **Complete sign up** → Handle sign up submission
- **Decision Point 1**: Authentication method
  - **Google OAuth**: Direct authentication
  - **Email**: Requires email verification

### 3. Email Verification (Email path only)
- **Send verification email** → Clerk handles this
- **Verify email** → Email verification page/component

### 4. Additional User Information
- **Gather Birth-date and City/State** → User profile completion form
- Store in Clerk user metadata (public or private)

### 5. Organization Management
- **Decision Point 2**: Organization choice
  - **Create new organization** → Organization creation form
  - **Invite teammates** → Invitation system
  - **Join existing organization** → Organization selection/join flow

### 6. Final State
- **View organization workspace** → Dashboard/workspace page
- **Display Birthdate and City/State** → Show user profile information

---

## Technology Stack Recommendations

### Frontend Framework
- **Next.js 14+** (App Router) - Recommended for Clerk integration
- **React** - UI framework
- **TypeScript** - Type safety

### Authentication & User Management
- **Clerk** - Authentication provider
  - `@clerk/nextjs` - Next.js integration
  - Prebuilt components: `<SignUp />`, `<SignIn />`, `<UserButton />`, `<OrganizationSwitcher />`

### Styling
- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** (optional) - Pre-built components

### State Management
- Clerk handles most auth state
- React Context or Zustand for app-specific state (if needed)

---

## Project Structure

```
clerk-auth-flow/
├── app/
│   ├── (auth)/
│   │   ├── sign-up/
│   │   │   └── page.tsx          # Sign up page
│   │   ├── verify-email/
│   │   │   └── page.tsx          # Email verification page
│   │   └── layout.tsx            # Auth layout
│   ├── (dashboard)/
│   │   ├── complete-profile/
│   │   │   └── page.tsx          # Gather birthdate & location
│   │   ├── organization/
│   │   │   ├── create/
│   │   │   │   └── page.tsx      # Create organization
│   │   │   ├── join/
│   │   │   │   └── page.tsx      # Join existing organization
│   │   │   └── invite/
│   │   │       └── page.tsx      # Invite teammates
│   │   ├── workspace/
│   │   │   └── page.tsx          # Organization workspace (final state)
│   │   └── layout.tsx            # Protected dashboard layout
│   ├── layout.tsx                # Root layout with ClerkProvider
│   ├── page.tsx                  # Landing page
│   └── api/                      # API routes if needed
├── components/
│   ├── auth/
│   │   ├── SignUpForm.tsx        # Custom sign up component (optional)
│   │   └── EmailVerification.tsx # Email verification component
│   ├── profile/
│   │   └── ProfileCompletionForm.tsx  # Birthdate & location form
│   ├── organization/
│   │   ├── CreateOrganizationForm.tsx
│   │   ├── JoinOrganizationForm.tsx
│   │   └── InviteTeammatesForm.tsx
│   └── workspace/
│       └── WorkspaceDashboard.tsx     # Main workspace view
├── lib/
│   ├── clerk.ts                  # Clerk utilities
│   └── utils.ts                  # Helper functions
├── middleware.ts                 # Clerk middleware for route protection
└── .env.local                    # Environment variables
```

---

## Required Pages & Components

### 1. Landing Page (`/`)
- Welcome page
- Navigation to sign up

### 2. Sign Up Page (`/sign-up`)
- Clerk `<SignUp />` component
- Support for:
  - Google OAuth button
  - Email sign up form
- Redirect logic based on auth method

### 3. Email Verification Page (`/verify-email`)
- Email verification component
- Only shown for email sign ups
- Redirect to profile completion after verification

### 4. Profile Completion Page (`/complete-profile`)
- Form to collect:
  - Birth date (date picker)
  - City/State (text inputs or location picker)
- Store in Clerk user metadata
- Required before accessing organization features

### 5. Organization Choice Page (`/organization`)
- Decision point: Create new or Join existing
- Two buttons/options:
  - "Create New Organization" → `/organization/create`
  - "Join Existing Organization" → `/organization/join`

### 6. Create Organization Page (`/organization/create`)
- Organization creation form:
  - Organization name
  - Optional: description, logo
- After creation → redirect to invite page

### 7. Invite Teammates Page (`/organization/invite`)
- Invitation form:
  - Email input(s)
  - Role selection (if applicable)
- Use Clerk's organization invitation API
- Option to skip and go to workspace

### 8. Join Organization Page (`/organization/join`)
- List of available organizations to join
- Search/filter organizations
- Join button for each organization
- Or enter invitation code

### 9. Workspace Page (`/workspace`)
- Main dashboard after completing flow
- Display:
  - User's birthdate
  - User's city/state
  - Organization information
  - Organization members
- Protected route (requires auth + org membership)

---

## Data Models & Clerk Configuration

### User Metadata (Clerk)
Store in Clerk user's `publicMetadata` or `privateMetadata`:
```typescript
{
  birthDate: string;      // ISO date string
  city: string;
  state: string;
}
```

### Organization Data (Clerk)
- Organization name, slug
- Members and roles
- Clerk handles organization management

---

## Clerk Configuration Requirements

### 1. Dashboard Settings
- Enable Google OAuth provider
- Enable Email/Password authentication
- Configure email verification settings
- Enable Organizations feature
- Set up organization roles/permissions (if needed)

### 2. Environment Variables
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/complete-profile
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/complete-profile
```

### 3. Middleware Configuration
- Protect routes requiring authentication
- Redirect unauthenticated users to sign up
- Handle organization-based access control

---

## Routing & Navigation Flow

```
/ (landing)
  ↓
/sign-up
  ↓
[Auth Method Decision]
  ├─ Google → /complete-profile
  └─ Email → /verify-email → /complete-profile
      ↓
/complete-profile
  ↓
/organization (choice page)
  ├─ Create → /organization/create → /organization/invite → /workspace
  └─ Join → /organization/join → /workspace
      ↓
/workspace (final destination)
```

### Route Protection Logic
1. **Public routes**: `/`, `/sign-up`, `/sign-in`
2. **Authenticated routes**: `/complete-profile`, `/organization/*`
3. **Organization-required routes**: `/workspace`
4. **Conditional redirects**:
   - If user hasn't completed profile → `/complete-profile`
   - If user doesn't belong to org → `/organization`
   - If user belongs to org → `/workspace`

---

## Key Implementation Details

### 1. Sign Up Flow Detection
- Detect if user signed up via Google (OAuth) or Email
- Use Clerk's `user.externalAccounts` or session metadata
- Route accordingly (skip email verification for OAuth)

### 2. Profile Completion Check
- Middleware or component check for `user.publicMetadata.birthDate`
- Redirect to `/complete-profile` if missing
- Store data using Clerk's `clerkClient.users.updateUserMetadata()`

### 3. Organization State Management
- Check if user belongs to an organization
- Use `useOrganization()` hook from Clerk
- Redirect to organization choice if no org

### 4. Email Verification
- Clerk handles email sending
- Create verification page that uses Clerk's verification flow
- Auto-redirect after successful verification

### 5. Invitation System
- Use Clerk's organization invitation API
- `clerkClient.organizations.createOrganizationInvitation()`
- Handle invitation acceptance flow

---

## Additional Considerations

### Error Handling
- Invalid email verification tokens
- Organization creation failures
- Profile completion validation
- Network errors

### User Experience
- Loading states during auth flows
- Success/error messages
- Form validation
- Responsive design

### Security
- Validate all user inputs
- Sanitize data before storing in metadata
- Protect API routes
- Use Clerk's built-in security features

### Testing Strategy
- Test Google OAuth flow
- Test email verification flow
- Test organization creation/joining
- Test profile completion
- Test workspace access

---

## Next Steps for Implementation

1. ✅ **Planning** (current step)
2. Set up Next.js project with TypeScript
3. Install and configure Clerk
4. Create project structure
5. Implement landing page
6. Implement sign up flow
7. Implement email verification
8. Implement profile completion
9. Implement organization management
10. Implement workspace dashboard
11. Add route protection and middleware
12. Style and polish UI
13. Test complete flow
14. Deploy

