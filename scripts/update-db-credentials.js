// Script to update DATABASE_URL in .env file
const fs = require('fs')
const path = require('path')
const readline = require('readline')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

const envPath = path.join(__dirname, '..', '.env')

function question(query) {
  return new Promise(resolve => rl.question(query, resolve))
}

async function updateCredentials() {
  console.log('\n🔧 EXEQUON Database Credentials Update\n')
  console.log('Based on your connection string:\n')
  console.log('  Database: Exequon1')
  console.log('  Username: postgres')
  console.log('  Host: localhost')
  console.log('  Port: 5432')
  console.log('  SSL Mode: prefer\n')
  
  // Get password
  const password = await question('Enter your PostgreSQL password: ')
  
  // Build DATABASE_URL
  // Note: Using Exequon1 as specified (PostgreSQL will handle case)
  const databaseUrl = `postgresql://postgres:${password}@localhost:5432/Exequon1?schema=public&sslmode=prefer`
  
  // Read existing .env
  let envContent = ''
  if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, 'utf8')
  }
  
  // Update or add DATABASE_URL
  if (envContent.includes('DATABASE_URL=')) {
    // Replace existing
    envContent = envContent.replace(
      /DATABASE_URL="[^"]*"/,
      `DATABASE_URL="${databaseUrl}"`
    )
  } else {
    // Add if doesn't exist
    if (envContent && !envContent.endsWith('\n')) {
      envContent += '\n'
    }
    envContent += `DATABASE_URL="${databaseUrl}"\n`
  }
  
  // Write back
  fs.writeFileSync(envPath, envContent, 'utf8')
  
  console.log('\n✅ .env file updated successfully!\n')
  console.log(`DATABASE_URL="${databaseUrl.replace(/:([^:@]+)@/, ':****@')}"\n`)
  
  console.log('Next steps:')
  console.log('1. Test connection: node scripts/check-db-connection.js')
  console.log('2. Run migrations: npx prisma migrate dev')
  console.log('3. Seed test data: npx tsx prisma/seed.ts\n')
  
  rl.close()
}

updateCredentials().catch(console.error)





