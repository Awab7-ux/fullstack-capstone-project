# GiftLink user stories

## User story template

- **Story:** As a `<role>`, I want `<goal>`, so that `<benefit>`.
- **Acceptance criteria:**
  - `<observable condition>`
  - `<observable condition>`
- **Priority:** `<high | medium | low>`
- **Label:** `<new | icebox | technical debt | backlog>`

## GiftLink stories

### 1. Browse available gifts

- **Story:** As a neighbor, I want to browse available gifts, so that I can find useful items nearby.
- **Acceptance criteria:**
  - The gifts page displays each item's image, name, condition, and date added.
  - Selecting a gift opens its detail page.
- **Priority:** high
- **Label:** new

### 2. View gift details

- **Story:** As a recipient, I want to see a gift's details and comments, so that I can decide whether it meets my needs.
- **Acceptance criteria:**
  - A gift detail page shows its description, category, condition, age, and comments.
  - An unknown gift ID displays a not-found response.
- **Priority:** high
- **Label:** new

### 3. Search gifts

- **Story:** As a neighbor, I want to filter gifts by name, category, condition, and age, so that I can quickly find a suitable item.
- **Acceptance criteria:**
  - Each search field can be used on its own or combined with other fields.
  - Results reflect all supplied filters.
- **Priority:** high
- **Label:** backlog

### 4. Create an account

- **Story:** As a new community member, I want to register with my name and email, so that I can access my GiftLink account.
- **Acceptance criteria:**
  - Registration validates required fields and a valid email address.
  - Successful registration returns a token and saves the account identity for the session.
- **Priority:** high
- **Label:** new

### 5. Sign in

- **Story:** As a registered member, I want to sign in, so that I can manage my account.
- **Acceptance criteria:**
  - Correct credentials authenticate the member.
  - Invalid credentials show an error without exposing account secrets.
- **Priority:** high
- **Label:** new

### 6. Update profile

- **Story:** As a signed-in member, I want to update my first and last name, so that my profile stays current.
- **Acceptance criteria:**
  - Profile updates require a valid bearer token.
  - Successful updates return a refreshed token and updated name.
- **Priority:** medium
- **Label:** backlog

### 7. Learn about GiftLink

- **Story:** As a first-time visitor, I want to understand GiftLink and start browsing, so that I know how to participate.
- **Acceptance criteria:**
  - The home page describes the service and its give-and-find purpose.
  - A prominent Get Started link opens the gifts page.
- **Priority:** medium
- **Label:** new

### 8. Run the application consistently

- **Story:** As a maintainer, I want automated checks and Docker builds, so that changes can be verified consistently before release.
- **Acceptance criteria:**
  - Pull requests and pushes to `main` run backend tests and build the frontend.
  - CI builds both service Docker images without requiring application secrets.
- **Priority:** medium
- **Label:** technical debt
