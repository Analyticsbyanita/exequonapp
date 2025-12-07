const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

console.log('🚀 Building EXEQUON Desktop Application...\n')

// Step 1: Build Next.js app
console.log('📦 Building Next.js application...')
try {
  execSync('npm run build', { stdio: 'inherit' })
  console.log('✅ Next.js build completed\n')
} catch (error) {
  console.error('❌ Next.js build failed:', error.message)
  process.exit(1)
}

// Step 2: Build Electron app
console.log('⚡ Building Electron application...')
try {
  execSync('npm run electron:build', { stdio: 'inherit' })
  console.log('✅ Electron build completed\n')
} catch (error) {
  console.error('❌ Electron build failed:', error.message)
  process.exit(1)
}

console.log('🎉 EXEQUON Desktop Application build complete!')
console.log('📁 Check the electron-dist folder for the installer')





