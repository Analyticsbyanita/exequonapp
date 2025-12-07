// Script to help fix DATABASE_URL in .env file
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

async function fixDatabaseUrl() {
  console.log('\n🔧 EXEQUON Database Configuration Fix\n')
  console.log('This will help you update your DATABASE_URL in .env file\n')
  
  // Check if .env exists
  if (!fs.existsSync(envPath)) {
    console.error('❌ .env file not found!')
    console.log('Creating .env file...\n')
  }
  
  // Read current .env
  let envContent = ''
  if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, 'utf8')
  }
  
  // Get credentials from user
  console.log('Please provide your PostgreSQL credentials:\n')
  
  const username = await question('PostgreSQL Username (usually "postgres"): ')
  const password = await question('PostgreSQL Password: ')
  const database = await question('Database Name (default: exequon1): ') || 'exequon1'
  const host = await question('Host (default: localhost): ') || 'localhost'
  const port = await question('Port (default: 5432): ') || '5432'
  
  // Build DATABASE_URL
  const databaseUrl = `postgresql://${username}:${password}@${host}:${port}/${database}?schema=public`
  
  // Update .env file
  if (envContent.includes('DATABASE_URL=')) {
    // Replace existing DATABASE_URL
    envContent = envContent.replace(
      /DATABASE_URL="[^"]*"/,
      `DATABASE_URL="${databaseUrl}"`
    )
  } else {
    // Add DATABASE_URL if it doesn't exist
    if (envContent && !envContent.endsWith('\n')) {
      envContent += '\n'
    }
    envContent += `DATABASE_URL="${databaseUrl}"\n`
  }
  
  // Write back to file
  fs.writeFileSync(envPath, envContent, 'utf8')
  
  console.log('\n✅ .env file updated successfully!\n')
  console.log(`DATABASE_URL="${databaseUrl.replace(/:([^:@]+)@/, ':****@')}"\n`)
  
  console.log('Next steps:')
  console.log('1. Test connection: node scripts/check-db-connection.js')
  console.log('2. Run migrations: npx prisma migrate dev')
  console.log('3. Seed test data: npx tsx prisma/seed.ts\n')
  
  rl.close()
}

fixDatabaseUrl().catch(console.error)





