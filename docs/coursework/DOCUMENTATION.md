# ContribuX — Student Time Barter Platform
### *"Exchange your knowledge for time."*

> **DBMS Mini Project Report | GitHub README | Hackathon Submission | Viva Reference**

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Problem Statement](#2-problem-statement)
3. [Solution](#3-solution)
4. [Motivation & Inspiration](#4-motivation--inspiration)
   - [4.1 Revenue Model](#41-revenue-model)
   - [4.2 Advantages & Disadvantages](#42-advantages--disadvantages)
5. [Objectives](#5-objectives)
6. [System Features](#6-system-features)
7. [System Architecture](#7-system-architecture)
8. [Database Design](#8-database-design)
   - [8.1 Entities](#81-entities)
   - [8.2 Relationships](#82-relationships)
   - [8.3 Cardinality Table](#83-cardinality-table)
   - [8.4 ER Diagram](#84-er-diagram-textual)
   - [8.5 Relational Schema](#85-relational-schema)
9. [Table Structure (Detailed)](#9-table-structure-detailed)
10. [Constraints](#10-constraints)
11. [SQL DDL & DML](#11-sql-ddl--dml)
12. [Complex Queries (Chapter 3)](#12-complex-queries-chapter-3)
13. [Business Logic](#13-business-logic)
14. [Edge Cases & Validations](#14-edge-cases--validations)
15. [Limitations](#15-limitations)
16. [Future Enhancements](#16-future-enhancements)
17. [Conclusion](#17-conclusion)
18. [Viva Prep Section](#18-viva-prep-section)
19. [Extra: Scenarios & Flow Diagrams](#19-extra-scenarios--flow-diagrams)

---

# 1. Project Overview

| Field       | Details                                                                  |
|-------------|--------------------------------------------------------------------------|
| **Title**   | ContribuX — Student Time Barter Platform                                 |
| **Version** | 1.0.0                                                                    |
| **Tech Stack** | Next.js 16, MySQL 8, Better Auth, mysql2, Framer Motion, Tailwind CSS |
| **Type**    | Full-Stack Web Application (DBMS Mini Project, PBL)                      |
| **Tagline** | *"Exchange your knowledge for time."*                                    |

## Description

ContribuX is a **peer-to-peer academic skill exchange platform** designed exclusively for students. Instead of paying money for tutoring or mentoring, students trade using **Time Credits** — a commodity they earn by teaching others.

## The Core Idea

```
1 Credit = 1 Hour of Learning or Teaching

Teaching a skill  →  + 1 Credit (Earn)
Learning a skill  →  - 1 Credit (Spend)
```

**Example:**
- Aditya (CS student) teaches Python to Vidya → Aditya earns `1.0 credit`
- Vidya (Math student) spends `1.0 credit` from her wallet
- Vidya then teaches Calculus to Sarthak → Vidya earns back `1.0 credit`

This creates a **self-sustaining academic economy**.

---

# 2. Problem Statement

## The Real-World Problem

Millions of students across India and the world possess valuable knowledge but **cannot afford formal tutoring**. A first-year student who is excellent at coding cannot afford to pay ₹500/hr for physics help, even though a physics student sitting next to them would love free coding tutoring.

## Issues with Existing Systems

| System              | Problem                                              |
|---------------------|------------------------------------------------------|
| **Paid Tutoring Sites** | Expensive, inaccessible to low-income students   |
| **Free WhatsApp Groups** | No accountability, no scheduling, no reliability |
| **YouTube Tutorials** | One-way, no personalized interaction              |
| **College Platforms** | Outdated, no peer-to-peer economy concept         |
| **Barter Attempts** | Informal, easily exploited, no tracking           |

## Why Money-Based Systems Fail for Students

1. **Financial Inequality**: Students from different backgrounds have wildly different spending capacity.
2. **No Equal Exchange**: A CS student's hour is valued higher monetarily than a literature student's hour — which is unfair in an academic context.
3. **Psychological Barriers**: Students are hesitant to charge their peers money for academic help.
4. **No Accountability**: Informal arrangements have no proof of completion, no history, no recourse.

---

# 3. Solution

## How ContribuX Solves It

ContribuX introduces a **Time-Based Economy** where every student's time is valued equally — **1 hour of teaching = 1 credit**, regardless of subject or department.

### The Economy Works As Follows:

```
[New User Joins]
       ↓
[Receives 5 Free Starter Credits]
       ↓
[Can Book Others' Skills (Spend Credits)]
   OR
[Lists Their Own Skill (Start Earning)]
       ↓
[Session Completed]
       ↓
[MySQL TRANSACTION executes atomically]
  → Learner Wallet:  -1.0 credit
  → Teacher Wallet:  +1.0 credit
  → Transaction Log: 2 records created
  → Booking Status:  updated to 'completed'
```

### Why This Works:
- **No money involved** — removes financial barriers
- **Everyone contributes** — the economy only grows when people both teach AND learn
- **Verifiable** — every session is recorded in a relational database with ACID guarantees
- **Accountable** — ratings and history are permanently stored

---

# 4. Motivation & Inspiration

## Why Was This Idea Chosen?

The idea was born from a real observation in engineering colleges: **students who are weak in one subject are often strong in another.** Despite this, they spend money on expensive coaching or simply struggle alone.

The concept of **Time Banking** (community hours exchange) exists in the social sector — ContribuX brings it into academia in a digitized, gamified form.

## Real-World Relevance

- Over 38 million students in Indian higher education (UGC, 2023)
- 68% of students reported they cannot afford regular paid tutoring (NSSO)
- The "gig economy of knowledge" is a growing global trend (Coursera, Udemy peer programs)
- IIT and IIM students run informal tutoring networks — ContribuX formalizes this

---

## 4.1 Revenue Model

While ContribuX uses time credits instead of money, the **platform itself** can sustain revenue through:

| Revenue Stream              | How It Works                                                                |
|-----------------------------|-----------------------------------------------------------------------------|
| **Credit Top-Up (Freemium)**| Users can purchase real credits via the integrated (mock) Stripe gateway    |
| **Institutional Licensing** | Colleges pay a monthly subscription to deploy ContribuX for their campus    |
| **Premium Listings**        | Providers can pay to feature/boost their skill listing in Explore           |
| **Data Analytics**          | Anonymized skill-demand heatmaps sold to ed-tech companies and institutions |
| **Corporate Collaboration** | Companies sponsor credits for students who learn in-demand industry skills  |

**Your direct benefit as the founder:**
- Percentage cut on every real-money Stripe Top-Up transaction
- Subscription revenue from college licensing
- Advertising from ed-tech brands targeting this exact demographic

---

## 4.2 Advantages & Disadvantages

### Advantages

| # | Advantage                           | Counter-Argument (Handled)                                              |
|---|-------------------------------------|-------------------------------------------------------------------------|
| 1 | **Zero cost for students**          | "But the platform itself costs money to run" → Covered by institutional licensing |
| 2 | **Equal valuation of all subjects** | "Some skills are harder to teach" → Duration & rating system compensates |
| 3 | **Self-sustaining economy**         | "What if no one teaches?" → Starter credits + platform curation incentivize it |
| 4 | **ACID-compliant credit transfers** | "What if the app crashes mid-transfer?" → MySQL transactions are atomic, crash-safe |
| 5 | **Builds community & network**      | "Students won't share knowledge" → Gamified leaderboards and ratings motivate |
| 6 | **Accessible anywhere**             | "Needs internet" → PWA version planned for offline-first access         |

### Disadvantages

| # | Disadvantage                         | Counter-Argument                                                            |
|---|--------------------------------------|-----------------------------------------------------------------------------|
| 1 | **Relies on student honesty**        | Rating system + admin moderation minimizes bad actors                      |
| 2 | **Session quality varies**           | Ratings, reviews, and flagging system planned for v2                        |
| 3 | **Cold start problem** (empty market)| Seed data + college partnership events bootstrap initial user base          |
| 4 | **Not revenue-generating for users** | Platform's purpose is knowledge exchange, not income — credits suffice     |
| 5 | **No real-time scheduling**          | Future calendar integration (Google Calendar API) planned                  |

---

# 5. Objectives

## Functional Goals

- [x] Allow students to register and maintain authenticated sessions
- [x] Enable skill "listing" creation for services students offer
- [x] Implement a booking and request system for skill exchange sessions
- [x] Build a credit-based wallet system with full transaction ledger
- [x] Implement atomic credit transfers on session completion
- [x] Provide a personalized dashboard with active listings and session history
- [x] Allow profile editing (name, department, bio)
- [x] Allow purchasing credits via a simulated Stripe checkout flow

## Technical / Learning Goals (PBL)

- [x] **No ORM** — All SQL is raw, parameterized, hand-written (mysql2/promise)
- [x] **ACID transactions** — Session completion uses `BEGIN`, `COMMIT`, `ROLLBACK`
- [x] **Relational integrity** — All foreign keys with `ON DELETE CASCADE`
- [x] **Authentication without magic** — Better Auth on top of raw MySQL pool
- [x] **Modern full-stack** — Next.js 16 App Router with server-side API routes

---

# 6. System Features

## 6.1 Authentication
- Email + password signup via **Better Auth**
- Secure password hashing, session token management
- Session persisted in `session` table with expiry
- Route protection via `src/proxy.js` middleware

## 6.2 Listings (Skill Marketplace)
- Students create skill listings: title, description, category, credits/hour, duration
- Listings are discoverable on the `Explore` page
- Filter by category and search by keyword
- Soft-delete (set `isActive = FALSE`) to preserve booking history

## 6.3 Booking System
- Any user can request a session from any listing
- Provider receives a notification on the Dashboard (pending requests)
- Provider can **Accept** (→ `scheduled`) or **Reject** (→ `rejected`) a booking
- Session completion triggers the atomic credit transfer

## 6.4 Wallet System
- Every user has exactly **one** wallet (enforced by `UNIQUE` constraint on `userId`)
- Starting balance: **5.0 credits**
- Balance auto-created on first API access
- Credits can be purchased via mock Stripe Top-Up (`/wallet/top-up`)

## 6.5 Transaction Ledger
- Every credit movement creates a `Transaction` record
- Shows: date, description, status, signed amount (+/-)
- Full history visible at `/wallet`

## 6.6 Dashboard
- Real-time snapshot of: balance, active listings, pending bookings, recent transactions
- Personalized greeting with user's profile data

---

# 7. System Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React/Next.js 16)               │
│  ┌────────────┐ ┌────────────┐ ┌───────────┐ ┌───────────────┐  │
│  │ Landing    │ │ Dashboard  │ │  Explore  │ │ Wallet/TopUp  │  │
│  │ Login/     │ │ Profile    │ │  Listings │ │ Bookings      │  │
│  │ Signup     │ │            │ │           │ │               │  │
│  └────────────┘ └────────────┘ └───────────┘ └───────────────┘  │
└──────────────────────────┬───────────────────────────────────────┘
                           │  HTTP (fetch)
┌──────────────────────────▼───────────────────────────────────────┐
│                   BACKEND (Next.js API Routes)                   │
│  /api/auth/*  /api/dashboard  /api/listings  /api/bookings      │
│  /api/profile  /api/wallet  /api/wallet/top-up                  │
│  /api/sessions/complete                                           │
└──────────────────────────┬───────────────────────────────────────┘
                           │  mysql2/promise pool
┌──────────────────────────▼───────────────────────────────────────┐
│                      DATABASE (MySQL 8)                           │
│  user  ·  account  ·  session  ·  Listing  ·  Booking           │
│  Wallet  ·  Transaction  ·  verification                         │
└──────────────────────────────────────────────────────────────────┘
```

| Layer      | Technology              | Purpose                                              |
|------------|-------------------------|------------------------------------------------------|
| Frontend   | Next.js 16, React       | Server & Client Components, App Router               |
| Styling    | Tailwind CSS            | Utility-first responsive design                      |
| Animations | Framer Motion           | Page transitions, micro-interactions                 |
| Backend    | Next.js API Routes      | REST API handlers (no separate server)               |
| Auth       | Better Auth             | Auth session management on top of raw MySQL pool     |
| Database   | MySQL 8 (raw)           | All queries via `mysql2/promise` — no ORM            |
| Hosting    | Vercel (planned)        | Edge-compatible deployment                           |

---

# 8. Database Design

## 8.1 Entities

| Entity         | Description                                              |
|----------------|----------------------------------------------------------|
| `user`         | Core identity: student registered on the platform        |
| `account`      | Authentication credentials (password hash, OAuth tokens) |
| `session`      | Active login session with token and expiry               |
| `verification` | Email verification tokens                                |
| `Listing`      | A skill/service offered by a student (the "product")     |
| `Booking`      | A session request between a requester and a provider     |
| `Wallet`       | A user's credit balance account                          |
| `Transaction`  | A single credit movement on a wallet (debit or credit)   |

---

## 8.2 Relationships

### User → Wallet (1:1)
Each user owns exactly one wallet. Enforced by `UNIQUE` constraint on `Wallet.userId`.
```
user ────────── Wallet
(1)              (1)
```
> If a user is deleted, their wallet is automatically deleted (`ON DELETE CASCADE`)

### User → Listings (1:N)
One user (provider) can create multiple skill listings.
```
user ──────────< Listing
(1)              (N)
```

### Listing → Bookings (1:N)
Each listing can receive many booking requests from different learners.
```
Listing ──────────< Booking
(1)                  (N)
```

### Booking → Transaction (1:2)
Each completed booking creates exactly **two** transaction records — one debit and one credit.
```
Booking ──────────< Transaction
(1)                  (2 — debit + credit)
```

### User → Transactions (1:N via Wallet)
A user's wallet has many transactions over time.
```
user ─── Wallet ──────────< Transaction
(1)       (1)               (N)
```

---

## 8.3 Cardinality Table

| Relationship                       | Type    | Enforced By                          |
|------------------------------------|---------|--------------------------------------|
| `user` → `Wallet`                  | 1:1     | `UNIQUE(userId)` in `Wallet`         |
| `user` → `Listing`                 | 1:N     | `FK: Listing.providerId → user.id`   |
| `user` → `Booking` (as requester)  | 1:N     | `FK: Booking.requesterId → user.id`  |
| `user` → `Booking` (as provider)   | 1:N     | `FK: Booking.providerId → user.id`   |
| `Listing` → `Booking`              | 1:N     | `FK: Booking.listingId → Listing.id` |
| `Wallet` → `Transaction`           | 1:N     | `FK: Transaction.walletId → Wallet.id` |
| `user` → `session`                 | 1:N     | `FK: session.userId → user.id`       |
| `user` → `account`                 | 1:N     | `FK: account.userId → user.id`       |

---

## 8.4 ER Diagram (Textual)

```
                    ┌───────────────┐
                    │     USER      │
                    │───────────────│
                    │ PK: id        │
                    │    name       │
                    │    email      │
                    │    department │
                    │    bio        │
                    │    rating     │
                    └──────┬────────┘
          ┌────────────────┼────────────────────┐
          │                │                    │
          ▼                ▼                    ▼
   ┌────────────┐   ┌────────────────┐   ┌────────────────┐
   │   WALLET   │   │    LISTING     │   │    BOOKING     │
   │────────────│   │────────────────│   │────────────────│
   │ PK: id     │   │ PK: id         │   │ PK: id         │
   │ FK: userId │   │    title       │   │ FK: listingId  │
   │    balance │   │    category    │   │ FK: requesterId│
   └──────┬─────┘   │    credits/hr  │   │ FK: providerId │
          │         │ FK: providerId │   │    status      │
          ▼         └───────┬────────┘   │    scheduledAt │
   ┌────────────┐           │            └───────┬────────┘
   │TRANSACTION │           └────────────────────┘
   │────────────│         (Booking links to Listing
   │ PK: id     │          AND two users)
   │ FK: walletId│
   │    amount  │
   │    type    │
   │    desc    │
   └────────────┘
```

---

## 8.5 Relational Schema

```
user(id, name, email, emailVerified, image, department, bio, rating, totalSessions, createdAt, updatedAt)

account(id, accountId, providerId, userId*, accessToken, refreshToken, password, createdAt, updatedAt)
   userId* → user(id)

session(id, token, userId*, expiresAt, ipAddress, userAgent, createdAt, updatedAt)
   userId* → user(id)

Listing(id, title, description, category, creditsPerHour, durationMinutes, isActive, providerId*, createdAt, updatedAt)
   providerId* → user(id)

Booking(id, listingId*, requesterId*, providerId*, status, scheduledAt, durationMinutes, notes, createdAt, updatedAt)
   listingId*    → Listing(id)
   requesterId*  → user(id)
   providerId*   → user(id)

Wallet(id, userId*, balance, createdAt, updatedAt)
   userId* → user(id)   [UNIQUE]

Transaction(id, walletId*, amount, type, description, status, bookingId, createdAt)
   walletId* → Wallet(id)
```

*Denotes Foreign Key*

---

# 9. Table Structure (Detailed)

## 9.1 `user` Table

| Column          | Data Type      | Constraints                        | Description                    |
|-----------------|----------------|------------------------------------|--------------------------------|
| `id`            | VARCHAR(255)   | PRIMARY KEY                        | Unique user identifier (CUID)  |
| `name`          | VARCHAR(255)   | NOT NULL                           | Full display name              |
| `email`         | VARCHAR(255)   | NOT NULL, UNIQUE                   | Login email (unique per user)  |
| `emailVerified` | BOOLEAN        | NOT NULL                           | Whether email is verified      |
| `image`         | TEXT           | NULL                               | Avatar/profile picture URL     |
| `department`    | VARCHAR(255)   | NULL                               | Academic department            |
| `bio`           | TEXT           | NULL                               | User-written bio               |
| `rating`        | FLOAT          | DEFAULT 5.0                        | Average session rating         |
| `totalSessions` | INT            | DEFAULT 0                          | Counter of completed sessions  |
| `createdAt`     | TIMESTAMP      | NOT NULL                           | Registration timestamp         |
| `updatedAt`     | TIMESTAMP      | NOT NULL                           | Last profile update            |

## 9.2 `account` Table (Managed by Better Auth)

| Column                   | Data Type   | Constraints     | Description                     |
|--------------------------|-------------|-----------------|---------------------------------|
| `id`                     | VARCHAR(255)| PRIMARY KEY     | Account record ID               |
| `accountId`              | VARCHAR(255)| NOT NULL        | Provider-specific account ID    |
| `providerId`             | VARCHAR(255)| NOT NULL        | Auth provider (e.g. credential) |
| `userId`                 | VARCHAR(255)| FK → user.id    | Owning user                     |
| `password`               | TEXT        | NULL            | Bcrypt-hashed password          |
| `accessToken`            | TEXT        | NULL            | OAuth access token              |
| `refreshToken`           | TEXT        | NULL            | OAuth refresh token             |
| `accessTokenExpiresAt`   | TIMESTAMP   | NULL            | Token expiry                    |

## 9.3 `session` Table (Managed by Better Auth)

| Column       | Data Type   | Constraints           | Description                    |
|--------------|-------------|-----------------------|--------------------------------|
| `id`         | VARCHAR(255)| PRIMARY KEY           | Session ID                     |
| `token`      | VARCHAR(255)| NOT NULL, UNIQUE      | Secure random session token    |
| `userId`     | VARCHAR(255)| FK → user.id          | Session owner                  |
| `expiresAt`  | TIMESTAMP   | NOT NULL              | Session expiry                 |
| `ipAddress`  | TEXT        | NULL                  | Client IP (for audit)          |
| `userAgent`  | TEXT        | NULL                  | Browser user-agent             |

## 9.4 `Listing` Table

| Column           | Data Type   | Constraints         | Description                        |
|------------------|-------------|---------------------|------------------------------------|
| `id`             | VARCHAR(255)| PRIMARY KEY         | Listing ID                         |
| `title`          | VARCHAR(255)| NOT NULL            | Skill name                         |
| `description`    | TEXT        | NOT NULL            | Detailed description               |
| `category`       | VARCHAR(255)| NOT NULL            | Subject category (e.g. CS, Math)   |
| `creditsPerHour` | FLOAT       | DEFAULT 1.0         | Credit cost per hour               |
| `durationMinutes`| INT         | DEFAULT 60          | Expected session length            |
| `isActive`       | BOOLEAN     | DEFAULT TRUE        | Soft delete flag                   |
| `providerId`     | VARCHAR(255)| FK → user.id        | Teaching user                      |
| `createdAt`      | TIMESTAMP   | DEFAULT CURRENT_TS  | Creation time                      |
| `updatedAt`      | TIMESTAMP   | AUTO ON UPDATE      | Last modification time             |

## 9.5 `Booking` Table

| Column           | Data Type   | Constraints               | Description                        |
|------------------|-------------|---------------------------|------------------------------------|
| `id`             | VARCHAR(255)| PRIMARY KEY               | Booking ID                         |
| `listingId`      | VARCHAR(255)| FK → Listing.id           | Which skill is being booked        |
| `requesterId`    | VARCHAR(255)| FK → user.id              | The learner (customer)             |
| `providerId`     | VARCHAR(255)| FK → user.id              | The teacher (service provider)     |
| `status`         | VARCHAR(255)| DEFAULT 'requested'       | requested/scheduled/rejected/completed |
| `scheduledAt`    | TIMESTAMP   | NULL                      | Agreed session datetime            |
| `durationMinutes`| INT         | DEFAULT 60                | Session length in minutes          |
| `notes`          | TEXT        | NULL                      | Learner's notes to provider        |

## 9.6 `Wallet` Table

| Column      | Data Type   | Constraints              | Description                    |
|-------------|-------------|--------------------------|--------------------------------|
| `id`        | VARCHAR(255)| PRIMARY KEY              | Wallet ID                      |
| `userId`    | VARCHAR(255)| FK → user.id, **UNIQUE** | One wallet per user            |
| `balance`   | FLOAT       | DEFAULT 5.0              | Current credit balance         |
| `createdAt` | TIMESTAMP   | DEFAULT CURRENT_TS       | Wallet creation time           |
| `updatedAt` | TIMESTAMP   | AUTO ON UPDATE           | Last balance change            |

## 9.7 `Transaction` Table

| Column        | Data Type   | Constraints         | Description                            |
|---------------|-------------|---------------------|----------------------------------------|
| `id`          | VARCHAR(255)| PRIMARY KEY         | Transaction record ID                  |
| `walletId`    | VARCHAR(255)| FK → Wallet.id      | Wallet this affects                    |
| `amount`      | FLOAT       | NOT NULL            | Positive = credit, Negative = debit    |
| `type`        | VARCHAR(255)| DEFAULT 'credit'    | `credit` or `debit`                    |
| `description` | TEXT        | NOT NULL            | Human-readable description             |
| `status`      | VARCHAR(255)| DEFAULT 'completed' | Transaction status                     |
| `bookingId`   | VARCHAR(255)| NULL                | Links to the source booking (nullable) |
| `createdAt`   | TIMESTAMP   | DEFAULT CURRENT_TS  | When the transaction occurred          |

---

# 10. Constraints

## 10.1 Primary Key Constraints
All tables use `VARCHAR(255)` primary keys (CUID format) for globally unique, URL-safe IDs without auto-increment fragility.

## 10.2 Foreign Key Constraints (With Cascade)

```sql
-- Deleting a user cascades to EVERYTHING they own
account.userId      → user.id    ON DELETE CASCADE
session.userId      → user.id    ON DELETE CASCADE
Listing.providerId  → user.id    ON DELETE CASCADE
Booking.requesterId → user.id    ON DELETE CASCADE
Booking.providerId  → user.id    ON DELETE CASCADE
Wallet.userId       → user.id    ON DELETE CASCADE
Transaction.walletId→ Wallet.id  ON DELETE CASCADE
Booking.listingId   → Listing.id ON DELETE CASCADE
```

## 10.3 Unique Constraints

| Table    | Column    | Business Rule                          |
|----------|-----------|----------------------------------------|
| `user`   | `email`   | No two users can share an email        |
| `session`| `token`   | Every session token must be unique     |
| `Wallet` | `userId`  | Each user gets exactly one wallet      |

## 10.4 Business Logic Constraints (Enforced in Application Layer)

| Rule                                | Enforcement Location                        |
|-------------------------------------|---------------------------------------------|
| Wallet cannot go negative           | `sessions/complete` API checks balance first |
| Credits only transfer on completion | Credit transfer locked inside a `TRANSACTION` block |
| Only provider can mark complete     | `session.user.id === booking.providerId` check |
| Booking must be `scheduled` to complete | Status checked before transfer          |
| User cannot book their own listing  | `requesterId !== providerId` validation     |

---

# 11. SQL DDL & DML

## 11.1 CREATE TABLE Queries

```sql
-- Auth Core
CREATE TABLE user (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  emailVerified BOOLEAN NOT NULL,
  image TEXT,
  createdAt TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP NOT NULL,
  department VARCHAR(255),
  bio TEXT,
  rating FLOAT DEFAULT 5.0,
  totalSessions INT DEFAULT 0
);

CREATE TABLE session (
  id VARCHAR(255) PRIMARY KEY,
  expiresAt TIMESTAMP NOT NULL,
  token VARCHAR(255) NOT NULL UNIQUE,
  createdAt TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP NOT NULL,
  ipAddress TEXT,
  userAgent TEXT,
  userId VARCHAR(255) NOT NULL,
  FOREIGN KEY (userId) REFERENCES user(id) ON DELETE CASCADE
);

CREATE TABLE account (
  id VARCHAR(255) PRIMARY KEY,
  accountId VARCHAR(255) NOT NULL,
  providerId VARCHAR(255) NOT NULL,
  userId VARCHAR(255) NOT NULL,
  accessToken TEXT,
  refreshToken TEXT,
  idToken TEXT,
  accessTokenExpiresAt TIMESTAMP,
  refreshTokenExpiresAt TIMESTAMP,
  scope TEXT,
  password TEXT,
  createdAt TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP NOT NULL,
  FOREIGN KEY (userId) REFERENCES user(id) ON DELETE CASCADE
);

-- Application Tables
CREATE TABLE Listing (
  id VARCHAR(255) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(255) NOT NULL,
  creditsPerHour FLOAT DEFAULT 1.0,
  durationMinutes INT DEFAULT 60,
  isActive BOOLEAN DEFAULT TRUE,
  providerId VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (providerId) REFERENCES user(id) ON DELETE CASCADE
);

CREATE TABLE Booking (
  id VARCHAR(255) PRIMARY KEY,
  listingId VARCHAR(255) NOT NULL,
  requesterId VARCHAR(255) NOT NULL,
  providerId VARCHAR(255) NOT NULL,
  status VARCHAR(255) DEFAULT 'requested',
  scheduledAt TIMESTAMP NULL,
  durationMinutes INT DEFAULT 60,
  notes TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (listingId) REFERENCES Listing(id) ON DELETE CASCADE,
  FOREIGN KEY (requesterId) REFERENCES user(id) ON DELETE CASCADE,
  FOREIGN KEY (providerId) REFERENCES user(id) ON DELETE CASCADE
);

CREATE TABLE Wallet (
  id VARCHAR(255) PRIMARY KEY,
  userId VARCHAR(255) NOT NULL UNIQUE,
  balance FLOAT DEFAULT 5.0,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES user(id) ON DELETE CASCADE
);

CREATE TABLE Transaction (
  id VARCHAR(255) PRIMARY KEY,
  walletId VARCHAR(255) NOT NULL,
  amount FLOAT NOT NULL,
  type VARCHAR(255) DEFAULT 'credit',
  description TEXT NOT NULL,
  status VARCHAR(255) DEFAULT 'completed',
  bookingId VARCHAR(255),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (walletId) REFERENCES Wallet(id) ON DELETE CASCADE
);
```

## 11.2 INSERT Sample Data

```sql
-- Users
INSERT INTO user (id, name, email, emailVerified, createdAt, updatedAt, department, bio)
VALUES
  ('u1', 'Aditya', 'aditya@example.com', 1, NOW(), NOW(), 'Computer Science', 'Full-stack dev exploring AI.'),
  ('u2', 'Vidya',  'vidya@example.com',  1, NOW(), NOW(), 'Mathematics',      'Math major, loves algorithms.'),
  ('u3', 'Sarthak','sarthak@example.com',1, NOW(), NOW(), 'Physics',          'Solving real-world problems.'),
  ('u4', 'Shilpi', 'shilpi@example.com', 1, NOW(), NOW(), 'Design',           'UI/UX enthusiast.');

-- Wallets (5.0 starter credits each)
INSERT INTO Wallet (id, userId, balance, createdAt, updatedAt)
VALUES
  ('w1', 'u1', 5.0, NOW(), NOW()),
  ('w2', 'u2', 5.0, NOW(), NOW()),
  ('w3', 'u3', 5.0, NOW(), NOW()),
  ('w4', 'u4', 5.0, NOW(), NOW());

-- Listings
INSERT INTO Listing (id, title, description, category, creditsPerHour, providerId, createdAt, updatedAt)
VALUES
  ('l1', 'Python Programming', 'Beginner to advanced Python for CS students.', 'Programming', 1.0, 'u1', NOW(), NOW()),
  ('l2', 'Calculus Fundamentals', 'Limits, derivatives, integrals explained simply.', 'Mathematics', 1.0, 'u2', NOW(), NOW()),
  ('l3', 'Mechanics & Thermodynamics', 'Core physics concepts with problem solving.', 'Physics', 1.0, 'u3', NOW(), NOW()),
  ('l4', 'UI/UX Design Basics', 'Figma, wireframing, and visual design principles.', 'Design', 1.0, 'u4', NOW(), NOW());

-- Bookings
INSERT INTO Booking (id, listingId, requesterId, providerId, status, scheduledAt, durationMinutes, createdAt, updatedAt)
VALUES
  ('b1', 'l1', 'u2', 'u1', 'completed', '2024-03-15 10:00:00', 60, NOW(), NOW()),
  ('b2', 'l2', 'u3', 'u2', 'scheduled', '2024-03-20 14:00:00', 60, NOW(), NOW());

-- Transactions (for completed booking b1)
INSERT INTO Transaction (id, walletId, amount, type, description, bookingId, status, createdAt)
VALUES
  ('t1', 'w2', -1.0, 'debit',  'Session: "Python Programming" with Aditya', 'b1', 'completed', NOW()),
  ('t2', 'w1',  1.0, 'credit', 'Session: "Python Programming" with Vidya',  'b1', 'completed', NOW());

-- Update balances accordingly
UPDATE Wallet SET balance = 6.0 WHERE id = 'w1'; -- Aditya earned
UPDATE Wallet SET balance = 4.0 WHERE id = 'w2'; -- Vidya spent
```

---

# 12. Complex Queries (Chapter 3)

## 12.1 Constraints-Based Queries

### Q1: Find all bookings that have blocked (requested but not acted upon for more than 7 days)
```sql
SELECT B.id, B.status, B.createdAt,
       U1.name AS requester, U2.name AS provider, L.title
FROM Booking B
JOIN user U1 ON B.requesterId = U1.id
JOIN user U2 ON B.providerId = U2.id
JOIN Listing L ON B.listingId = L.id
WHERE B.status = 'requested'
  AND B.createdAt < NOW() - INTERVAL 7 DAY;
```
**Explanation:** Uses constraint `status = 'requested'` and date condition to find stale pending requests for admin review.

---

## 12.2 Aggregate Functions

### Q2: Total credits earned and spent by each user
```sql
SELECT U.name,
       SUM(CASE WHEN T.amount > 0 THEN T.amount ELSE 0 END) AS total_earned,
       SUM(CASE WHEN T.amount < 0 THEN ABS(T.amount) ELSE 0 END) AS total_spent,
       W.balance AS current_balance
FROM user U
JOIN Wallet W ON W.userId = U.id
LEFT JOIN Transaction T ON T.walletId = W.id
GROUP BY U.id, U.name, W.balance
ORDER BY total_earned DESC;
```

### Q3: Most popular skill categories by booking count
```sql
SELECT L.category, COUNT(B.id) AS booking_count
FROM Listing L
LEFT JOIN Booking B ON B.listingId = L.id
GROUP BY L.category
ORDER BY booking_count DESC;
```

### Q4: Average rating of all providers who completed at least 3 sessions
```sql
SELECT U.name, U.rating, U.totalSessions
FROM user U
WHERE U.totalSessions >= 3
ORDER BY U.rating DESC;
```

---

## 12.3 Set Operations

### Q5: Find users who are both providers AND learners (active in both roles)
```sql
SELECT DISTINCT requesterId AS userId FROM Booking
INTERSECT
SELECT DISTINCT providerId AS userId FROM Booking;
```

### Q6: Find providers who have never been a learner on the platform
```sql
SELECT DISTINCT providerId AS userId FROM Booking
EXCEPT
SELECT DISTINCT requesterId AS userId FROM Booking;
```

---

## 12.4 Subqueries

### Q7: Find users with above-average wallet balance
```sql
SELECT U.name, W.balance
FROM user U
JOIN Wallet W ON W.userId = U.id
WHERE W.balance > (
  SELECT AVG(balance) FROM Wallet
);
```

### Q8: Find the listing with the most bookings
```sql
SELECT L.title, L.category, L.creditsPerHour
FROM Listing L
WHERE L.id = (
  SELECT listingId
  FROM Booking
  GROUP BY listingId
  ORDER BY COUNT(*) DESC
  LIMIT 1
);
```

---

## 12.5 Joins

### Q9: Full booking report with all related entities
```sql
SELECT
  B.id AS booking_id,
  B.status,
  B.scheduledAt,
  B.durationMinutes,
  L.title AS skill,
  L.creditsPerHour,
  R.name AS learner,
  R.department AS learner_dept,
  P.name AS teacher,
  P.department AS teacher_dept
FROM Booking B
INNER JOIN Listing L ON B.listingId = L.id
INNER JOIN user R ON B.requesterId = R.id
INNER JOIN user P ON B.providerId = P.id
ORDER BY B.createdAt DESC;
```

### Q10: All transactions with wallet owner information
```sql
SELECT
  T.id, T.amount, T.type, T.description, T.createdAt,
  U.name AS wallet_owner, W.balance AS current_balance
FROM Transaction T
INNER JOIN Wallet W ON T.walletId = W.id
INNER JOIN user U ON W.userId = U.id
ORDER BY T.createdAt DESC;
```

---

## 12.6 Views

### V1: Active skill marketplace view
```sql
CREATE VIEW ActiveMarketplace AS
SELECT
  L.id, L.title, L.description, L.category,
  L.creditsPerHour, L.durationMinutes,
  U.name AS provider_name,
  U.department AS provider_dept,
  U.rating AS provider_rating,
  U.totalSessions AS provider_sessions,
  COUNT(B.id) AS total_bookings
FROM Listing L
INNER JOIN user U ON L.providerId = U.id
LEFT JOIN Booking B ON B.listingId = L.id
WHERE L.isActive = TRUE
GROUP BY L.id, U.id;
```

**Usage:**
```sql
SELECT * FROM ActiveMarketplace WHERE category = 'Programming';
```

### V2: User financial summary
```sql
CREATE VIEW UserFinancialSummary AS
SELECT
  U.id, U.name, U.email, U.department,
  W.balance AS current_balance,
  COUNT(DISTINCT B1.id) AS sessions_taught,
  COUNT(DISTINCT B2.id) AS sessions_taken
FROM user U
JOIN Wallet W ON W.userId = U.id
LEFT JOIN Booking B1 ON B1.providerId = U.id AND B1.status = 'completed'
LEFT JOIN Booking B2 ON B2.requesterId = U.id AND B2.status = 'completed'
GROUP BY U.id, W.balance;
```

---

## 12.7 Triggers

### T1: Prevent wallet from going negative (safety net trigger)
```sql
DELIMITER $$

CREATE TRIGGER prevent_negative_balance
BEFORE UPDATE ON Wallet
FOR EACH ROW
BEGIN
  IF NEW.balance < 0 THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Insufficient credits: Wallet balance cannot go negative.';
  END IF;
END $$

DELIMITER ;
```

### T2: Update `updatedAt` on Listing change
```sql
DELIMITER $$

CREATE TRIGGER update_listing_timestamp
BEFORE UPDATE ON Listing
FOR EACH ROW
BEGIN
  SET NEW.updatedAt = NOW();
END $$

DELIMITER ;
```

### T3: Auto-create wallet for new user
```sql
DELIMITER $$

CREATE TRIGGER auto_create_wallet
AFTER INSERT ON user
FOR EACH ROW
BEGIN
  INSERT INTO Wallet (id, userId, balance, createdAt, updatedAt)
  VALUES (UUID(), NEW.id, 5.0, NOW(), NOW());
END $$

DELIMITER ;
```

---

## 12.8 Cursors

### C1: Cursor to generate a credit summary report for all users

```sql
DELIMITER $$

CREATE PROCEDURE GenerateCreditReport()
BEGIN
  DECLARE done INT DEFAULT FALSE;
  DECLARE uid VARCHAR(255);
  DECLARE uname VARCHAR(255);
  DECLARE bal FLOAT;

  DECLARE user_cursor CURSOR FOR
    SELECT U.id, U.name, W.balance
    FROM user U
    JOIN Wallet W ON W.userId = U.id;

  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;

  CREATE TEMPORARY TABLE IF NOT EXISTS CreditReport (
    user_name VARCHAR(255),
    balance FLOAT,
    status VARCHAR(50)
  );

  OPEN user_cursor;

  read_loop: LOOP
    FETCH user_cursor INTO uid, uname, bal;
    IF done THEN LEAVE read_loop; END IF;

    INSERT INTO CreditReport (user_name, balance, status)
    VALUES (
      uname,
      bal,
      CASE
        WHEN bal >= 5.0 THEN 'Healthy'
        WHEN bal >= 2.0 THEN 'Low'
        ELSE 'Critical'
      END
    );
  END LOOP;

  CLOSE user_cursor;

  SELECT * FROM CreditReport;
  DROP TEMPORARY TABLE CreditReport;
END $$

DELIMITER ;

-- To run:
CALL GenerateCreditReport();
```

---

# 13. Business Logic

## 13.1 Credit Transfer Logic

The credit transfer is the **most critical** business operation. It is implemented as an **atomic MySQL transaction** to guarantee ACID compliance:

```
POST /api/sessions/complete  { bookingId }
          │
          ▼
   Validate session:
   - Is caller the provider?      (Authorization)
   - Is booking in 'scheduled'?   (State Machine)
          │
          ▼
   Calculate amount:
   creditAmount = listing.creditsPerHour × (booking.durationMinutes / 60)
          │
          ▼
   Check learner balance:
   if (learner.balance < creditAmount) → return 402 Insufficient Credits
          │
          ▼
   BEGIN TRANSACTION
   │
   ├── UPDATE Wallet SET balance = balance - amount WHERE userId = learnerId
   ├── UPDATE Wallet SET balance = balance + amount WHERE userId = teacherId
   ├── INSERT Transaction (debit, -amount, learnerId's wallet)
   ├── INSERT Transaction (credit, +amount, teacherId's wallet)
   ├── UPDATE Booking SET status = 'completed'
   ├── UPDATE User SET totalSessions = totalSessions + 1 (teacher)
   └── UPDATE User SET totalSessions = totalSessions + 1 (learner)
          │
   COMMIT  ──── (all or nothing)
          │
   On Error → ROLLBACK (zero partial state)
```

## 13.2 Session Lifecycle (State Machine)

```
[Listing Created]
      │
      ▼
[Learner Requests Booking]  →  status: 'requested'
      │
      ▼
[Provider Reviews]
      │
      ├──── [Accept] ──→  status: 'scheduled'
      │                       │
      └──── [Reject] ──→  status: 'rejected'   (terminal)
                              │
                        [Session Happens]
                              │
                         [Provider Marks Complete]
                              │
                         status: 'completed'    (terminal)
                              │
                      [Credit Transfer Executes]
```

## 13.3 Booking Flow (User Perspective)

1. **Learner** visits Explore → finds a skill → clicks "Request Session" → fills notes
2. **Provider** sees a card on their Dashboard under "Pending Requests"
3. **Provider** clicks Accept → `status` becomes `scheduled`
4. Both users agree on time offline (or via notes)
5. After the real session, **Provider** clicks "Mark Complete" on the Dashboard
6. The `POST /api/sessions/complete` endpoint runs the atomic transaction
7. **Learner's** balance decreases; **Provider's** balance increases
8. Both see the new `Transaction` records in their Wallet ledger

---

# 14. Edge Cases & Validations

| Edge Case                         | Detection                                 | Handling                                      |
|-----------------------------------|-------------------------------------------|-----------------------------------------------|
| **Insufficient credits**          | `balance < creditAmount` check before TX  | Returns HTTP 402 with clear error message     |
| **Double booking prevention**     | Business rule: one active booking per slot| Checked in booking creation (v2 enforcement)  |
| **Provider completes own booking**| `session.user.id !== booking.providerId`  | Returns HTTP 403 Forbidden                    |
| **Wrong booking state**           | `booking.status !== 'scheduled'` check    | Returns HTTP 400 with current state info      |
| **Unauthenticated access**        | `getSession()` check at top of all routes | Returns HTTP 401 Unauthorized                 |
| **User deletes account**          | `ON DELETE CASCADE` on all FK relations   | All listings, bookings, wallet auto-deleted   |
| **Transfer crashes midway**       | MySQL `ROLLBACK` on any error             | Database rolls back to clean state            |
| **Duplicate wallet creation**     | `UNIQUE` constraint on `Wallet.userId`    | Second INSERT fails at DB level               |
| **Negative balance via trigger**  | `prevent_negative_balance` TRIGGER        | MySQL SIGNAL raises error before UPDATE stuck |

---

# 15. Limitations

| Limitation                        | Impact                                                             |
|-----------------------------------|--------------------------------------------------------------------|
| **No real-time notifications**    | Users must manually refresh dashboard to see new bookings          |
| **Relies on peer trust**          | No mechanism to verify a session actually happened                |
| **No in-app scheduling**          | Session time is agreed via notes — no calendar integration         |
| **No dispute resolution**         | If one party disagrees, no moderation system exists in v1          |
| **Mock payments only**            | Stripe top-up is simulated — no real money can be processed yet   |
| **No rating system yet**          | Users cannot rate each other after a session in current version    |
| **Single language**               | Platform is in English only; no i18n support                      |
| **No mobile app**                 | Web-only; mobile PWA is planned but not implemented                |

---

# 16. Future Enhancements

| Feature                    | Description                                                                       |
|----------------------------|-----------------------------------------------------------------------------------|
| **AI Skill Matching**      | ML model that recommends the best teacher based on a learner's profile and history |
| **Real-time Chat**         | WebSocket-based in-app messaging between booking parties                          |
| **Rating & Review System** | 5-star ratings and written reviews after session completion                       |
| **Calendar Integration**   | Google/Outlook calendar sync for session scheduling                               |
| **Native Stripe Payments** | Real credit purchases with actual Stripe API integration                         |
| **Blockchain Credits**     | On-chain credit ledger for tamper-proof, permanently auditable transactions        |
| **Mobile App (React Native)** | Cross-platform mobile app with push notifications                              |
| **Group Sessions**         | One provider, multiple learners sharing the credit cost                           |
| **Skill Endorsements**     | LinkedIn-style community endorsements for specific skills                         |
| **College Admin Dashboard**| Institution-level analytics, moderation panels, and trust score management       |

---

# 17. Conclusion

ContribuX demonstrates that academic collaboration can be **gamified, formalized, and equalized** through a smart application of relational database design and modern web technologies.

By replacing money with **time credits**, the platform eliminates the financial barriers that prevent peer-to-peer skill exchange in educational institutions. The system's backbone — a MySQL relational database with ACID-compliant transactions — ensures that every credit exchanged is reliable, auditable, and permanent.

**Key Technical Achievements:**
- Pure raw SQL implementation without any ORM (demonstrating DBMS competency)  
- ACID-compliant atomic credit transfers using MySQL transactions  
- Relational integrity enforced with 8+ foreign key constraints and cascade rules  
- Modern full-stack architecture with Next.js 16 and Better Auth  

**Impact:**
ContribuX can become a foundational infrastructure for any educational institution that values peer learning. It democratizes tutoring, rewards knowledge sharing, and builds collaborative academic communities — one credit at a time.

---

# 18. Viva Prep Section

## Q1: What is Normalization? Is ContribuX normalized?

**Answer:**  
Normalization is the process of organizing a relational database to reduce data redundancy and improve data integrity. It follows a set of rules called Normal Forms (NF).

In ContribuX:
- **1NF**: All tables have atomic values and primary keys. ✅
- **2NF**: All non-key attributes depend on the entire primary key (no partial dependencies). ✅  
- **3NF**: No transitive dependencies (e.g., `provider.rating` is in `user`, not repeated in `Listing`). ✅

The schema is in **3NF** — provider details like `name` are stored once in `user`, and referenced via `providerId` foreign key in `Listing`.

---

## Q2: Why MySQL? Why not NoSQL (MongoDB)?

**Answer:**  
ContribuX's data has **strong relationships** (users → wallets → transactions) and requires **ACID transactions** (atomic credit transfers). This makes a **relational database essential**.

| Factor              | MySQL (Chosen)        | MongoDB             |
|---------------------|-----------------------|---------------------|
| ACID Transactions   | ✅ Native             | ⚠️ Multi-doc only   |
| Relational Data     | ✅ Foreign Keys       | ❌ No joins natively |
| Data Consistency    | ✅ Strict schema      | ❌ Flexible (risky) |
| SQL Learning       | ✅ PBL Requirement    | ❌ N/A              |

---

## Q3: What is a Foreign Key?

**Answer:**  
A **Foreign Key (FK)** is a column in one table that references the **Primary Key (PK)** of another table. It enforces **referential integrity** — meaning you cannot have a booking for a user that doesn't exist.

**Example in ContribuX:**
```sql
Booking.requesterId → user.id
```
- You cannot create a Booking with a `requesterId` that isn't in the `user` table.
- If that user is deleted, `ON DELETE CASCADE` automatically removes their bookings too.

---

## Q4: What is a Transaction? How does ContribuX use it?

**Answer:**  
A **database transaction** is a unit of work that is treated as a single, indivisible operation. It either **completes fully** or **not at all**.

In ContribuX, when a session is complete:
```sql
BEGIN;
  UPDATE Wallet SET balance = balance - 1.0 WHERE userId = 'learner'; -- debit
  UPDATE Wallet SET balance = balance + 1.0 WHERE userId = 'teacher'; -- credit
  INSERT INTO Transaction ...  -- record debit
  INSERT INTO Transaction ...  -- record credit
  UPDATE Booking SET status = 'completed' ...
COMMIT;
```
If any one of these 5 operations fails (e.g. power cut), `ROLLBACK` restores the database as if nothing happened. This prevents a learner losing credits without the teacher gaining them.

---

## Q5: What are ACID Properties? Show them in your project.

| ACID Property    | Meaning                                              | ContribuX Implementation                              |
|------------------|------------------------------------------------------|-------------------------------------------------------|
| **Atomicity**    | All operations in a transaction succeed or all fail  | Credit debit+credit wrapped in single MySQL TX        |
| **Consistency**  | Database moves from one valid state to another       | Balance check before transfer; triggers prevent negatives |
| **Isolation**    | Concurrent transactions don't interfere              | MySQL row-level locking during UPDATE statements      |
| **Durability**   | Committed transactions survive system crashes        | MySQL writes to disk; COMMIT persisted to storage     |

---

## Q6: What is the difference between INNER JOIN and LEFT JOIN?

**Answer:**  
- **INNER JOIN**: Returns only rows where there is a **match in both tables**.
- **LEFT JOIN**: Returns all rows from the **left table**, and matching rows from the right (NULL if no match).

**In ContribuX:**
```sql
-- INNER JOIN: Only listings that HAVE bookings
SELECT L.title, COUNT(B.id) FROM Listing L
INNER JOIN Booking B ON B.listingId = L.id
GROUP BY L.id;

-- LEFT JOIN: All listings, even with ZERO bookings
SELECT L.title, COUNT(B.id) FROM Listing L
LEFT JOIN Booking B ON B.listingId = L.id
GROUP BY L.id;
```

---

## Q7: What is a View? When did you use it?

**Answer:**  
A **View** is a virtual table created by a stored SELECT query. It doesn't store data — it runs the query every time it is accessed. Used for simplifying complex queries.

ContribuX uses `ActiveMarketplace` view to abstract the multi-join query needed to display the Explore Skills page, making the API route code simpler.

---

## Q8: What is a Trigger? When is it useful?

**Answer:**  
A **Trigger** is an automatic action fired by the database in response to an event (INSERT, UPDATE, DELETE) on a table.

In ContribuX, `prevent_negative_balance` trigger fires **BEFORE** any wallet UPDATE to ensure no balance goes below 0 — even if the application code has a bug.

---

# 19. Extra: Scenarios & Flow Diagrams

## Scenario: Aditya Teaches Python to Vidya

### Step-by-Step Flow:

```
[1] ADITYA creates a Listing
    → INSERT INTO Listing (title='Python Programming', providerId='u1', creditsPerHour=1.0)

[2] VIDYA browses Explore page
    → SELECT * FROM ActiveMarketplace WHERE category = 'Programming'

[3] VIDYA requests a session
    → INSERT INTO Booking (listingId='l1', requesterId='u2', providerId='u1', status='requested')

[4] ADITYA sees it on Dashboard
    → SELECT * FROM Booking WHERE providerId='u1' AND status='requested'

[5] ADITYA accepts
    → UPDATE Booking SET status='scheduled', scheduledAt='2024-03-15 10:00' WHERE id='b1'

[6] Session happens (offline)

[7] ADITYA marks complete
    → POST /api/sessions/complete { bookingId: 'b1' }

[8] System validates and executes:
    BEGIN;
      UPDATE Wallet SET balance = balance - 1.0 WHERE userId = 'u2';  -- Vidya: 5.0 → 4.0
      UPDATE Wallet SET balance = balance + 1.0 WHERE userId = 'u1';  -- Aditya: 5.0 → 6.0
      INSERT INTO Transaction ... (debit, -1.0, Vidya's wallet)
      INSERT INTO Transaction ... (credit, +1.0, Aditya's wallet)
      UPDATE Booking SET status = 'completed' WHERE id = 'b1';
      UPDATE User SET totalSessions = totalSessions + 1 WHERE id = 'u1';
      UPDATE User SET totalSessions = totalSessions + 1 WHERE id = 'u2';
    COMMIT;

[9] Final database state:
    Aditya's Wallet: 6.0 credits 🟢
    Vidya's Wallet:  4.0 credits 🔴
    Booking b1:       status = 'completed'
    Transaction t1:   -1.0 (Vidya, debit)
    Transaction t2:   +1.0 (Aditya, credit)
```

---

## UI-to-Database Mapping

| User Action                     | Frontend Component              | API Route Called                  | SQL Operation                              |
|---------------------------------|---------------------------------|-----------------------------------|--------------------------------------------|
| Sign Up                         | `/auth/signup/page.js`          | `POST /api/auth/sign-up/email`    | `INSERT INTO user`, `INSERT INTO account`  |
| Log In                          | `/auth/login/page.js`           | `POST /api/auth/sign-in/email`    | `SELECT FROM user`, `INSERT INTO session`  |
| View Dashboard                  | `/dashboard/page.js`            | `GET /api/dashboard`              | JOIN across user, Wallet, Listing, Booking |
| Create Listing                  | `/listings/create/page.js`      | `POST /api/listings`              | `INSERT INTO Listing`                      |
| Browse Skills                   | `/explore/page.js`              | `GET /api/listings`               | `SELECT FROM Listing WHERE isActive=1`     |
| Book a Session                  | `/explore/[id]/page.js`         | `POST /api/bookings`              | `INSERT INTO Booking`                      |
| Accept Booking                  | `/dashboard/page.js`            | `PATCH /api/bookings/:id`         | `UPDATE Booking SET status='scheduled'`    |
| Complete Session                | `/dashboard/page.js`            | `POST /api/sessions/complete`     | *Full ACID transaction (7 SQL statements)* |
| View Wallet                     | `/wallet/page.js`               | `GET /api/wallet`                 | `SELECT FROM Wallet`, `SELECT Transaction` |
| Buy Credits                     | `/wallet/top-up/page.js`        | `POST /api/wallet/top-up`         | `UPDATE Wallet balance`, `INSERT Transaction` |
| Edit Profile                    | `/profile/page.js`              | `PATCH /api/profile`              | `UPDATE user SET name, department, bio`    |

---

*Documentation generated for ContribuX v1.0.0*  
*DBMS Mini Project | PBL Submission | 2024*
