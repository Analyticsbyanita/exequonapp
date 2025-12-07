# Fix Database Authentication Error

## Error Message
```
Authentication failed against database server at `localhost`, 
the provided database credentials for `user` are not valid.
```

## Quick Fix Steps

### 1. Open your `.env` file
Located in: `C:\Users\anita\.local\bin\.env`

### 2. Find the DATABASE_URL line
It should look like:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/exequon1?schema=public"
```

### 3. Update with your pgAdmin4 credentials

**Format:**
```env
DATABASE_URL="postgresql://YOUR_USERNAME:YOUR_PASSWORD@localhost:5432/exequon1?schema=public"
```

**Example:**
```env
DATABASE_URL="postgresql://postgres:MyPassword123@localhost:5432/exequon1?schema=public"
```

### 4. Common Username/Password Options

**Option A: Default PostgreSQL**
- Username: `postgres`
- Password: The password you set during PostgreSQL installation

**Option B: pgAdmin4 User**
- Username: The username you use to log into pgAdmin4
- Password: The password for that user

**Option C: Custom User**
- Username: Any PostgreSQL user you created
- Password: That user's password

### 5. Verify Database Exists

In pgAdmin4:
1. Connect to your PostgreSQL server
2. Check if database `exequon1` exists
3. If not, create it:
   - Right-click "Databases" → "Create" → "Database"
   - Name: `exequon1`
   - Click "Save"

### 6. Test Connection

After updating `.env`, test the connection:
```bash
node scripts/check-db-connection.js
```

### 7. Run Migrations

Once connection works:
```bash
npx prisma migrate dev
```

## Troubleshooting

### Still Getting Authentication Error?

1. **Check PostgreSQL is running**
   - Open Services (services.msc)
   - Find "postgresql" service
   - Make sure it's "Running"

2. **Verify credentials in pgAdmin4**
   - Try logging into pgAdmin4 with the same username/password
   - If that works, use those exact credentials

3. **Check port number**
   - Default is `5432`
   - If different, update in DATABASE_URL

4. **Test connection manually**
   ```bash
   psql -U your_username -d exequon1 -h localhost
   ```

### Common Issues

**Issue:** "role does not exist"
- **Fix:** Use a valid PostgreSQL username (usually `postgres`)

**Issue:** "password authentication failed"
- **Fix:** Double-check password spelling and case sensitivity

**Issue:** "database does not exist"
- **Fix:** Create database `exequon1` in pgAdmin4

## Quick Reference

**Database Name:** `exequon1`  
**Host:** `localhost`  
**Port:** `5432` (default)  
**Schema:** `public`

**Full format:**
```
postgresql://username:password@localhost:5432/exequon1?schema=public
```





