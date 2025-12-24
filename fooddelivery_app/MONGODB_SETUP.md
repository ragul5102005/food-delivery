# MongoDB Connection Setup

## Option 1: Local MongoDB Installation

1. Download MongoDB Community Server:
   https://www.mongodb.com/try/download/community

2. Install MongoDB on Windows:
   - Run the installer
   - Choose "Complete" installation
   - Install as Windows Service

3. Start MongoDB:
   - Open Command Prompt as Administrator
   - Run: `net start MongoDB`

4. Verify connection:
   - Run: `mongo` or `mongosh`

## Option 2: MongoDB Atlas (Cloud - Recommended)

1. Go to: https://www.mongodb.com/atlas
2. Create free account
3. Create new cluster (free tier)
4. Get connection string
5. Update .env file:

MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fooddelivery

## Option 3: Docker MongoDB

1. Install Docker
2. Run: `docker run -d -p 27017:27017 --name mongodb mongo`
3. Use: `MONGODB_URI=mongodb://localhost:27017/fooddelivery`

## Test Connection

Run: `node server.js`
Look for: "📦 Connected to MongoDB"