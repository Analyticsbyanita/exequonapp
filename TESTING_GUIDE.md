# EXEQUON Testing Guide

## 🎯 Quick Test Setup

### Step 1: Set Up Database

Make sure PostgreSQL is running and configured in your `.env` file:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/exequon?schema=public"
```

### Step 2: Run Migrations

```bash
npx prisma migrate dev
```

### Step 3: Seed Test Data

```bash
npm install tsx --save-dev
npx tsx prisma/seed.ts
```

Or use Prisma's seed command:

```bash
npx prisma db seed
```

---

## 🔑 Test Credentials

**All accounts use the same password:** `Test1234!`

### Recommended Test Accounts (Have Sample Data)

**Solo Entrepreneur:**
- **Email:** `solo@example.com`
- **Password:** `Test1234!`
- **Why:** This account has pre-populated tasks, communications, and KPIs

**Individual User (Company Email, Personal Use):**
- **Email:** `jane.doe@acmecorp.com`
- **Password:** `Test1234!`
- **Why:** Represents someone using EXEQUON personally for work at a company that hasn't signed up
- **Use Case:** Test individual productivity features for corporate employees

### Other Test Accounts

| Role | Email | Use Case |
|------|-------|----------|
| CEO | `ceo@testcorp.com` | Test executive dashboard |
| Department Head | `depthead@testcorp.com` | Test team management |
| Employee | `employee@testcorp.com` | Test employee view |
| SMB Owner | `smb@example.com` | Test business dashboard |
| Solo | `solo@example.com` | Test individual productivity |
| Individual | `jane.doe@acmecorp.com` | Test personal use at company |

---

## 🧪 Testing Workflow

### 1. Login Test

1. Navigate to: http://localhost:3000/auth/login
2. Enter: `solo@example.com` / `Test1234!`
3. Click "Sign In"
4. ✅ Should redirect to dashboard

### 2. Dashboard Test

1. After login, you should see:
   - Welcome message
   - Stats cards (tasks, communications)
   - Quick action cards
   - Recent activity
2. ✅ Verify all elements load correctly

### 3. Work Hub Test

1. Click "Work Hub" in sidebar
2. You should see 4 tasks:
   - 1 Completed (green)
   - 1 In Progress
   - 2 Pending (1 Urgent, 1 High)
3. Test filters:
   - Click "All" - shows all tasks
   - Click "Pending" - shows 2 tasks
   - Click "Completed" - shows 1 task
4. Test task completion:
   - Click "Complete" on a pending task
   - ✅ Task should move to completed

### 4. Communications Test

1. Click "Communications" in sidebar
2. You should see 2 communications:
   - 1 Email
   - 1 Meeting
3. Click "View Details" on any communication
4. ✅ Verify summary and content display

### 5. Metrics Test

1. Click "Metrics & KPIs" in sidebar
2. You should see 3 KPIs:
   - Daily Sales Target: 64% complete
   - Customer Response Time: 75% complete
   - Content Posts: 71% complete
3. ✅ Verify progress bars display correctly

### 6. Create New Task Test

1. Go to Work Hub
2. Click "+ New Task"
3. Fill in:
   - Title: "Test Task"
   - Description: "This is a test"
   - Priority: High
4. Submit
5. ✅ Task should appear in list

### 7. Create KPI Test

1. Go to Metrics & KPIs
2. Click "+ Create KPI"
3. Fill in:
   - Name: "Test KPI"
   - Target: 100
   - Current: 50
   - Unit: "items"
   - Period: "weekly"
4. Submit
5. ✅ KPI should appear with progress bar

### 8. Presentation Test

1. Click "Presentations" in sidebar
2. Click "+ Create New"
3. Fill in:
   - Title: "Test Presentation"
   - Topic: "Quarterly business review"
   - Type: Presentation
4. Click "Create with AI"
5. ✅ Presentation should be created

### 9. Integration Test

1. Click "Integrations" in sidebar
2. You should see available integrations
3. Click "Connect" on any integration
4. ✅ Should redirect to OAuth flow (may not complete without API keys)

### 10. Billing Test

1. Click "Billing" in sidebar
2. You should see:
   - Trial status (7 days remaining)
   - Subscription plans
3. ✅ Verify all plans display correctly

---

## 📊 Sample Data Overview

### solo@example.com Account
Includes:

### Tasks (4 total)
- ✅ Complete project documentation (COMPLETED)
- 🔄 Update website content (IN_PROGRESS)
- ⏳ Review Q4 marketing campaign (PENDING, HIGH)
- ⚠️ Follow up with client (PENDING, URGENT)

### Communications (2 total)
- 📧 Email: "Project Update Request"
- 🎥 Meeting: "Team Standup"

### KPIs (3 total)
- Daily Sales Target: $3,200 / $5,000 (64%)
- Customer Response Time: 1.5 / 2 hours (75%)
- Content Posts: 5 / 7 posts (71%)

---

## 🔄 Reset Test Data

To reset and start fresh:

```bash
# Reset database (WARNING: Deletes all data)
npx prisma migrate reset

# Reseed test data
npx tsx prisma/seed.ts
```

---

## 🐛 Common Issues

### Can't Login
- **Check:** Database is running
- **Check:** Migrations are applied (`npx prisma migrate dev`)
- **Check:** Seed script was run
- **Fix:** Re-run seed script

### No Sample Data
- **Check:** Using `solo@example.com` account
- **Check:** Seed script completed successfully
- **Fix:** Re-run seed script

### Database Connection Error
- **Check:** PostgreSQL is running
- **Check:** DATABASE_URL in .env is correct
- **Fix:** Verify connection string format

### Trial Expired
- **Fix:** Re-run seed script to reset trial dates
- **Or:** Manually update trial dates in database

---

## ✅ Testing Checklist

- [ ] Login works
- [ ] Dashboard loads
- [ ] Work Hub shows tasks
- [ ] Can create new task
- [ ] Can complete task
- [ ] Communications display
- [ ] KPIs show progress
- [ ] Can create new KPI
- [ ] Presentations page loads
- [ ] Can create presentation
- [ ] Integrations page loads
- [ ] Billing page displays
- [ ] Trial status shows correctly
- [ ] All role-based dashboards work

---

## 🎉 Ready to Test!

Use these credentials to test all features:

**Email:** `solo@example.com`  
**Password:** `Test1234!`

Happy testing! 🚀

