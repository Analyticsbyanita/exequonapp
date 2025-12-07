#!/bin/bash

# EXEQUON Web App Deployment Script
# This script helps deploy EXEQUON as a SaaS web application

echo "🚀 Deploying EXEQUON Web App..."

# Check if .env exists
if [ ! -f .env ]; then
    echo "❌ .env file not found. Please create one from .env.example"
    exit 1
fi

# Build the application
echo "📦 Building application..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build successful!"
echo ""
echo "📋 Deployment Options:"
echo "1. Vercel (Recommended for Next.js)"
echo "2. Docker"
echo "3. Traditional Server"
echo ""
echo "For Vercel: vercel --prod"
echo "For Docker: docker-compose up -d"
echo "For Server: npm start"





