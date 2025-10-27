#!/bin/bash

echo "🚀 Setting up Strapi CMS for Positivus..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js is installed"

# Create Strapi instance
echo "📦 Creating Strapi instance..."
npx create-strapi-app@latest positvus-cms --quickstart

echo ""
echo "✅ Strapi instance created!"
echo ""
echo "📝 Next steps:"
echo "1. Navigate to the positvus-cms directory"
echo "2. Follow the instructions in STRAPI_SETUP.md to create content types"
echo "3. Start the Strapi server: cd positvus-cms && npm run develop"
echo "4. Start the React app: npm run dev"
echo ""
echo "📖 Read STRAPI_SETUP.md for complete setup instructions"

