# EXEQUON Database Setup

## Database Name

Your PostgreSQL database name is: **exequon1**

## Environment Variable Configuration

Update your `.env` file with the correct database connection string:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/exequon1?schema=public"
```

### Common Connection String Formats

**Local PostgreSQL (default port):**
```env
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/exequon1?schema=public"
```

**pgAdmin4 / Custom User:**
```env
DATABASE_URL="postgresql://your_username:your_password@localhost:5432/exequon1?schema=public"
```

**Remote PostgreSQL:**
```env
DATABASE_URL="postgresql://username:password@host:5432/exequon1?schema=public"
```

**With SSL (production):**
```env
DATABASE_URL="postgresql://username:password@host:5432/exequon1?schema=public&sslmode=require"
```

## Setup Steps

### 1. Create Database in pgAdmin4

1. Open pgAdmin4
2. Connect to your PostgreSQL server
3. Right-click on "Databases" → "Create" → "Database"
4. Name: `exequon1`
5. Click "Save"

### 2. Update .env File

Make sure your `.env` file has:

```env
DATABASE_URL="postgresql://your_username:your_password@localhost:5432/exequon1?schema=public"
```

Replace:
- `your_username` - Your PostgreSQL username
- `your_password` - Your PostgreSQL password
- `localhost` - Your database host (if different)
- `5432` - Your PostgreSQL port (if different)

### 3. Run Migrations

```bash
npx prisma generate
npx prisma migrate dev --name init
```

This will:
- Generate Prisma Client
- Create all database tables in `exequon1`
- Set up the schema

### 4. Seed Test Data (Optional)

```bash
npx tsx prisma/seed.ts
```

## Verify Connection

Test your database connection:

```bash
npx prisma db pull
```

If successful, you'll see your database schema.

## Troubleshooting

### Connection Refused
- Check PostgreSQL is running
- Verify port (default: 5432)
- Check firewall settings

### Authentication Failed
- Verify username and password
- Check pg_hba.conf settings
- Ensure user has permissions

### Database Not Found
- Verify database name is `exequon1`
- Create database in pgAdmin4 if it doesn't exist
- Check spelling in DATABASE_URL

### Migration Errors
- Ensure database exists
- Check user has CREATE TABLE permissions
- Verify DATABASE_URL is correct

## Docker Setup

If using Docker, the database name is configured in `docker-compose.yml`:

```yaml
POSTGRES_DB: exequon1
```

## Production

For production deployments:
- Use connection pooling
- Enable SSL
- Use strong passwords
- Set up regular backups
- Monitor connection limits

---

**Database Name:** `exequon1`  
**Default Port:** `5432`  
**Schema:** `public`





