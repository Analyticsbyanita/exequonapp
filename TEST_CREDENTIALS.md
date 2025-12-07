# EXEQUON Test Credentials

## 🔐 Test Account Information

All test accounts use the same password for easy testing:

**Password:** `Test1234!`

---

## 👥 Test Accounts by Role

### 1. CEO (Enterprise User)
- **Email:** `ceo@testcorp.com`
- **Password:** `Test1234!`
- **Role:** CEO
- **Organization:** Test Corp
- **Use Case:** Test executive dashboard, company-wide metrics

### 2. Department Head (Enterprise User)
- **Email:** `depthead@testcorp.com`
- **Password:** `Test1234!`
- **Role:** Department Head
- **Organization:** Test Corp
- **Department:** Engineering
- **Use Case:** Test department dashboard, team management

### 3. Employee (Enterprise User)
- **Email:** `employee@testcorp.com`
- **Password:** `Test1234!`
- **Role:** Employee
- **Organization:** Test Corp
- **Department:** Engineering
- **Use Case:** Test employee dashboard, personal tasks

### 4. SMB Owner (Small Business)
- **Email:** `smb@example.com`
- **Password:** `Test1234!`
- **Role:** SMB Owner
- **Use Case:** Test SMB dashboard, business metrics

### 5. Solo Entrepreneur (Solo User)
- **Email:** `solo@example.com`
- **Password:** `Test1234!`
- **Role:** Solo Entrepreneur
- **Use Case:** Test solo dashboard, individual productivity
- **Note:** This account has sample data (tasks, communications, KPIs)

### 6. Individual User (Company Email, Personal Use)
- **Email:** `jane.doe@acmecorp.com`
- **Password:** `Test1234!`
- **Role:** Solo Entrepreneur
- **Use Case:** Test individual use case - works for a company but company hasn't signed up
- **Note:** This account has work-related sample data (tasks, communications, KPIs)
- **Scenario:** User uses EXEQUON personally for their work at a company that hasn't adopted EXEQUON

---

## 🚀 Quick Start Testing

### Step 1: Seed the Database

Run the seed script to create test accounts:

```bash
npx tsx prisma/seed.ts
```

Or if you don't have tsx:

```bash
npx prisma db seed
```

### Step 2: Login

1. Go to http://localhost:3000/auth/login
2. Use any of the test credentials above
3. Click "Sign In"

### Step 3: Explore Features

- **Dashboard:** View role-specific dashboard
- **Work Hub:** Manage tasks (solo account has sample tasks)
- **Communications:** View processed communications
- **Metrics:** Check KPIs (solo account has sample KPIs)
- **Integrations:** Test integration setup
- **Presentations:** Create AI presentations

---

## 📊 Sample Data

### solo@example.com Account
Includes:

### Tasks (4 items)
- ✅ 1 Completed task
- 🔄 1 In Progress task
- ⏳ 2 Pending tasks (1 Urgent, 1 High priority)

### Communications (2 items)
- 📧 1 Email
- 🎥 1 Meeting transcript

### KPIs (3 items)
- Daily Sales Target: $3,200 / $5,000
- Customer Response Time: 1.5 / 2 hours
- Content Posts: 5 / 7 posts per week

### jane.doe@acmecorp.com Account (Individual User)
Includes work-related data for someone using EXEQUON personally:

**Tasks (3 items)**
- ⏳ Prepare quarterly report for manager (PENDING, HIGH)
- ⚠️ Follow up on pending invoices (PENDING, URGENT)
- 🔄 Update project timeline (IN_PROGRESS, MEDIUM)

**Communications (2 items)**
- 📧 Email: "Meeting Request - Budget Review" from manager@acmecorp.com
- 🎥 Meeting: "Weekly Team Sync" on Microsoft Teams

**KPIs (3 items)**
- Tasks Completed Per Day: 6 / 8 tasks (75%)
- Email Response Time: 3.2 / 4 hours (80%)
- Project Milestones: 3 / 5 milestones (60%)

---

## 🧪 Testing Checklist

### Authentication
- [ ] Login with test credentials
- [ ] Sign up new account
- [ ] Trial status display
- [ ] Session persistence

### Dashboards
- [ ] CEO dashboard (company-wide view)
- [ ] Department Head dashboard (team view)
- [ ] Employee dashboard (personal view)
- [ ] SMB dashboard (business view)
- [ ] Solo dashboard (individual view)

### Features
- [ ] Create tasks
- [ ] Update task status
- [ ] Filter tasks
- [ ] Process communications
- [ ] View AI-generated summaries
- [ ] Create KPIs
- [ ] Track metrics
- [ ] Create presentations
- [ ] Connect integrations
- [ ] View billing page

### Role-Specific
- [ ] Test CEO features
- [ ] Test Department Head features
- [ ] Test Employee features
- [ ] Test SMB features
- [ ] Test Solo features

---

## 🔄 Reset Test Data

To reset and reseed the database:

```bash
# Reset database
npx prisma migrate reset

# Reseed
npx tsx prisma/seed.ts
```

---

## ⚠️ Important Notes

1. **Password Requirements:**
   - Minimum 8 characters
   - The test password `Test1234!` meets all requirements

2. **Trial Status:**
   - All test accounts have active 7-day trials
   - Trial ends 7 days from when seeded

3. **Database:**
   - Make sure PostgreSQL is running
   - Database migrations must be run first
   - Use `npx prisma migrate dev` before seeding

4. **Development Only:**
   - These credentials are for testing only
   - Never use in production
   - Change all passwords in production

---

## 🆘 Troubleshooting

**Can't login?**
- Check database is running
- Verify migrations are applied
- Run seed script again

**No sample data?**
- Check if solo@example.com account exists
- Re-run seed script
- Verify database connection

**Trial expired?**
- Re-run seed script to reset trial dates
- Or manually update trial dates in database

---

**Happy Testing! 🚀**

