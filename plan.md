# ChamaFlow - Implementation Plan

## Context

Build a digital ledger and payment automation platform for Kenyan Chamas (informal savings groups). The app digitizes merry-go-round rotations and fundraisers by automating M-Pesa collections/payouts via Payd API, with a real-time Convex-powered ledger.

**Tech Stack**: React (Vite) + Tailwind + shadcn/ui | Convex (backend/DB) | Payd API (M-Pesa) | Clerk (phone auth) | React Router v7

---

## Payd API Summary

- **Base URL**: `https://api.payd.money`
- **Auth**: HTTP Basic Auth (`Authorization: Basic base64(username:password)`)
- **No sandbox** - test with small amounts (KES 10 min)

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/v2/payments` | POST | STK Push collection (KES 10-250k) |
| `/api/v2/withdrawal` | POST | M-Pesa payout (KES 10-250k) |
| `/api/v1/accounts/{username}/all_balances` | GET | Check wallet balance |
| `/api/v1/status/{ref}` | GET | Transaction status lookup |
| `/api/v2/p2p` | POST | Payd-to-Payd transfer (instant, zero fee) |

**Webhook**: Payd POSTs to `callback_url` with final status. `result_code=0` + `success=true` = success. Use `transaction_reference` as idempotency key.

---

## Architecture

### Virtual Ledger Model
All physical KES sits in one Payd account (developer's). Convex DB tracks virtual balances per Chama. The `transactions` table is the audit trail.

### Payment Flow Pattern
```
Client -> mutation (creates pending tx) -> scheduler.runAfter(0, action)
Action -> calls Payd API -> updates tx with reference
Payd webhook -> HTTP endpoint -> internalMutation (completes tx, updates balance)
```

This ensures the DB record exists before any external call, giving crash safety and immediate UI feedback.

---

## Convex Schema (11 tables)

### `users`
- `clerkId`, `phone`, `name`, `avatarUrl?`, `isSuperAdmin?`
- Indexes: `by_clerk_id`, `by_phone`

### `chamas`
- `name`, `description?`, `createdBy` (ref users), `contributionAmount`, `currency`, `cycleType` (weekly|monthly), `cycleDay?`, `isActive`
- **Ledger fields**: `totalCollected`, `totalPaidOut`, `currentBalance`
- Indexes: `by_creator`, `by_active`

### `memberships` (junction: users <-> chamas)
- `userId`, `chamaId`, `role` (admin|member), `joinedAt`, `isActive`, `rotationOrder?`
- Indexes: `by_user`, `by_chama`, `by_chama_user`, `by_chama_rotation`

### `invites`
- `chamaId`, `code` (6-char alphanumeric), `createdBy`, `expiresAt?`, `maxUses?`, `usedCount`, `isActive`
- Indexes: `by_code`, `by_chama`

### `transactions` (core ledger)
- `chamaId`, `type` (collection|payout|fee), `status` (pending|completed|failed|expired)
- `amount`, `currency`, `phone`, `userId?`, `narration`
- `paydTransactionRef?`, `paydCorrelatorId?`, `mpesaReceiptNumber?`, `callbackPayload?`
- `initiatedAt`, `completedAt?`, `fundraiserId?`, `rotationCycleId?`
- Indexes: `by_chama`, `by_chama_status`, `by_user`, `by_payd_ref`, `by_phone_status`

### `payoutRequests` (two-step approval)
- `chamaId`, `requestedBy`, `recipientUserId`, `recipientPhone`, `amount`, `narration`
- `status` (pending_approval|approved|processing|completed|rejected|failed)
- `approvedBy?`, `transactionId?`, `requestedAt`, `processedAt?`, `rejectionReason?`
- Indexes: `by_chama`, `by_status`, `by_chama_status`

### `rotationSchedules`
- `chamaId`, `isActive`, `currentPosition`, `currentCycleNumber`, `startDate`, `nextPayoutDate`

### `rotationCycles`
- `scheduleId`, `chamaId`, `cycleNumber`, `recipientUserId`, `recipientPhone`
- `targetAmount`, `collectedAmount`, `status` (collecting|ready_for_payout|paid_out|skipped), `dueDate`

### `fundraisers`
- `chamaId`, `createdBy`, `title`, `description?`, `targetAmount`, `collectedAmount`
- `publicSlug`, `isPublic`, `isActive`, `deadline?`

### `contributions` (tracks who paid for what)
- `chamaId`, `userId?`, `contributorPhone`, `contributorName?`, `transactionId`, `amount`
- `rotationCycleId?`, `fundraiserId?`

---

## Project Structure

```
changa/
├── convex/
│   ├── schema.ts              # All 11 tables
│   ├── auth.config.ts         # Clerk JWT config
│   ├── http.ts                # Webhook endpoints (collection + payout + clerk)
│   ├── crons.ts               # Scheduled jobs
│   ├── users.ts               # User sync & queries
│   ├── chamas.ts              # Chama CRUD
│   ├── memberships.ts         # Member management
│   ├── transactions.ts        # Core ledger mutations
│   ├── payouts.ts             # Payout request workflow
│   ├── invites.ts             # Invite codes
│   ├── rotations.ts           # Merry-go-round logic
│   ├── fundraisers.ts         # Fundraiser + public contributions
│   ├── payd/
│   │   ├── collections.ts     # STK Push action ("use node")
│   │   ├── withdrawals.ts     # Payout action ("use node")
│   │   ├── balance.ts         # Balance check action
│   │   └── status.ts          # Transaction status polling
│   └── lib/
│       ├── auth.ts            # getUserOrThrow, requireChamaAdmin
│       ├── validators.ts      # Shared validators
│       └── constants.ts       # Shared constants
├── src/
│   ├── main.tsx               # Clerk + Convex providers
│   ├── App.tsx                # Router setup
│   ├── components/
│   │   ├── ui/                # shadcn/ui primitives
│   │   ├── layout/            # AppShell, Sidebar, Header
│   │   ├── chama/             # ChamaCard, CreateDialog, MemberList, Dashboard
│   │   ├── payments/          # CollectionDialog, PayoutDialog, TransactionList
│   │   ├── rotation/          # RotationSchedule, CurrentTurn, Setup
│   │   └── fundraiser/        # FundraiserCard, Progress, PublicContribute
│   ├── pages/
│   │   ├── HomePage.tsx       # Chama list
│   │   ├── ChamaPage.tsx      # Dashboard
│   │   ├── AdminPage.tsx      # Super-admin payout approvals
│   │   ├── JoinPage.tsx       # Accept invite
│   │   └── PublicContributePage.tsx  # No auth required
│   ├── hooks/                 # useCurrentUser, useChamaRole
│   └── lib/                   # utils, formatCurrency
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── .env.local                 # VITE_CONVEX_URL, VITE_CLERK_PUBLISHABLE_KEY
```

---

## Implementation Phases

### Phase 1: Foundation (START HERE)
1. Scaffold: `npm create vite@latest . -- --template react-ts`
2. Install deps: `convex`, `@clerk/clerk-react`, `react-router-dom`, `convex-helpers`
3. Set up Tailwind + shadcn/ui
4. `npx convex init` + write full `schema.ts` (all 11 tables)
5. Configure `convex/auth.config.ts` for Clerk JWT
6. Wire up `main.tsx` with ClerkProvider + ConvexProviderWithClerk
7. Set up React Router v7 in `App.tsx`
8. Implement `convex/lib/auth.ts` (getUserOrThrow, requireChamaAdmin)
9. Implement `convex/users.ts` (getOrCreateUser, getCurrentUser)
10. Implement `convex/chamas.ts` (create, listMyChamas, getChamaDetails)
11. Implement `convex/memberships.ts` (getMembers)
12. Build: HomePage (chama list), CreateChamaDialog, ChamaPage dashboard shell
13. **Verify**: Sign up with phone, create a chama, see it in the list

### Phase 2: Payments Core
- Set Payd env vars in Convex
- Implement `payd/collections.ts` (STK Push action)
- Implement `transactions.ts` (initiateCollection, completeCollection, markFailed)
- Implement `http.ts` (collection webhook endpoint)
- Build CollectionDialog + TransactionList components
- **Test**: KES 10 STK Push end-to-end

### Phase 3: Payouts
- Implement `payouts.ts` (request/approve/reject/complete flow)
- Implement `payd/withdrawals.ts` (withdrawal action)
- Add payout webhook route to `http.ts`
- Build AdminPage (super-admin approval dashboard)
- **Test**: KES 10 payout end-to-end

### Phase 4: Invites & Membership
- Implement `invites.ts` (create/join/validate)
- Build InviteDialog + JoinPage

### Phase 5: Merry-Go-Round
- Implement `rotations.ts` (setup, status, advance logic)
- Implement `crons.ts` (reminders, rotation advancement, tx expiry)
- Build RotationSetup + RotationSchedule + CurrentTurn components

### Phase 6: Fundraisers
- Implement `fundraisers.ts` (create, public slug, contributePublic)
- Build FundraiserCard + Progress + PublicContributePage (no auth)

### Phase 7: Polish
- Transaction expiry cron (5-min timeout for pending STK pushes)
- Balance check action + super-admin balance display
- Loading/empty states, mobile-responsive layout
- Error handling and edge cases

---

## Key Design Decisions

1. **Mutation -> scheduler -> Action pattern**: DB record exists before external API call. Crash-safe, immediate UI feedback.
2. **Virtual ledger**: Single Payd account, virtual balances in Convex. ACID-consistent.
3. **Two-step payouts**: Admin requests, Super-Admin approves. Prevents unauthorized withdrawals.
4. **Public contributions**: `contributePublic` mutation skips auth. Safe because it only triggers STK Push to the contributor's own phone.
5. **Idempotent webhooks**: `paydTransactionRef` index prevents double-processing.

---

## Environment Variables

**Convex (server-side)**:
- `PAYD_USERNAME` / `PAYD_PASSWORD` - Payd API credentials
- `CLERK_JWT_ISSUER_DOMAIN` - Clerk issuer URL

**`.env.local` (client-side)**:
- `VITE_CONVEX_URL` - Convex deployment URL
- `VITE_CLERK_PUBLISHABLE_KEY` - Clerk publishable key

---

## Verification

1. **Auth**: Sign up with phone number, verify user appears in Convex `users` table
2. **Chama CRUD**: Create chama, verify in dashboard, invite member via code
3. **Collection**: Trigger STK Push (KES 10), confirm on phone, verify webhook updates balance in real-time
4. **Payout**: Request payout as admin, approve as super-admin, verify M-Pesa receipt on recipient's phone
5. **Rotation**: Set up 3-member rotation, collect contributions, verify cycle advances
6. **Fundraiser**: Create public fundraiser, contribute without account via public link, verify progress updates
