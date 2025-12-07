# Update .env File with Database Credentials

## Your Database Information

- **Database Name:** Exequon1
- **Username:** postgres
- **Host:** localhost
- **Port:** 5432
- **SSL Mode:** prefer

## Step-by-Step Instructions

### 1. Open your `.env` file
Location: `C:\Users\anita\.local\bin\.env`

### 2. Find or add the DATABASE_URL line

Update it to match this format (replace `YOUR_PASSWORD` with your actual password):

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/Exequon1?schema=public&sslmode=prefer"
```

### 3. Example (with password "mypassword123"):

```env
DATABASE_URL="postgresql://postgres:mypassword123@localhost:5432/Exequon1?schema=public&sslmode=prefer"
```

### 4. Save the file

### 5. Test the connection

```bash
node scripts/check-db-connection.js
```

### 6. Run migrations

```bash
npx prisma migrate dev
```

### 7. Seed test data

```bash
npx tsx prisma/seed.ts
```

## Important Notes

- **Database name is case-sensitive:** Use `Exequon1` (capital E)
- **Username:** `postgres` (not "postgre")
- **SSL Mode:** `prefer` (as specified in your connection string)
- **Password:** Replace `YOUR_PASSWORD` with your actual PostgreSQL password

## Complete .env File Example

```env
DATABASE_URL="postgresql://postgres:your_password_here@localhost:5432/Exequon1?schema=public&sslmode=prefer"
NEXTAUTH_SECRET="your-secret-key-here"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
OPENAI_API_KEY=""
```

## Troubleshooting

If you get authentication errors:
1. Double-check the password spelling
2. Verify username is `postgres` (not "postgre")
3. Make sure database `Exequon1` exists in pgAdmin4
4. Check PostgreSQL service is running





