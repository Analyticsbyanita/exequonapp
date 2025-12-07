// Script to check database connection
require('dotenv').config()
const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function checkConnection() {
  console.log('\n🔍 Checking database connection...\n')
  
  // Show current DATABASE_URL (masked password)
  const dbUrl = process.env.DATABASE_URL
  if (!dbUrl) {
    console.error('❌ DATABASE_URL not found in .env file')
    process.exit(1)
  }
  
  // Mask password in output
  const maskedUrl = dbUrl.replace(/:([^:@]+)@/, ':****@')
  console.log(`📋 Current DATABASE_URL: ${maskedUrl}\n`)
  
  try {
    // Try to connect
    await prisma.$connect()
    console.log('✅ Database connection successful!\n')
    
    // Try a simple query
    const userCount = await prisma.user.count()
    console.log(`📊 Found ${userCount} users in database\n`)
    
    await prisma.$disconnect()
    process.exit(0)
  } catch (error) {
    console.error('❌ Database connection failed!\n')
    console.error('Error:', error.message)
    console.error('\n💡 To fix this:')
    console.error('1. Open your .env file')
    console.error('2. Update DATABASE_URL with correct credentials:')
    console.error('   DATABASE_URL="postgresql://username:****@localhost:5432/database?schema=public"')
    console.error('\n3. Replace:')
    console.error('   - username: Your PostgreSQL username')
    console.error('   - ****: Your PostgreSQL password (never commit this!)')
    console.error('   - database: Your database name\n')
    
    await prisma.$disconnect()
    process.exit(1)
  }
}

checkConnection()


