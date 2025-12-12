# Quick Start Guide

This guide will get you up and running with EduLearn in minutes.

## ⚡ 5-Minute Setup

### Step 1: Start MongoDB
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Copy connection string and update .env
```

### Step 2: Setup Backend
```bash
cd EducationPlatform/backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update .env if needed (optional - defaults work with local MongoDB)

# Seed database with sample data
npm run seed

# Start server
npm start
```

Server will output: `Server running on port 5000`

### Step 3: Setup Frontend
```bash
# Open new terminal
cd EducationPlatform/frontend

# Option 1: Python (if installed)
python -m http.server 8000

# Option 2: Node.js
npx http-server
```

### Step 4: Open Application
- Navigate to `http://localhost:8000`
- Or `http://localhost:3000` depending on your server

## 🔑 Login Credentials

After seeding, use these test accounts:

**Student Account:**
```
Email: student1@example.com
Password: password123
```

**Instructor Account:**
```
Email: instructor@example.com
Password: password123
```

**Admin Account:**
```
Email: admin@example.com
Password: admin123
```

## 📝 First Steps

1. **Register** - Create a new account or login with test credentials
2. **Browse Courses** - Navigate to Courses page
3. **Enroll** - Click on a course and click "Enroll Now"
4. **Dashboard** - View your enrolled courses and progress
5. **Profile** - Update your profile information
6. **Admin** (if admin) - Access admin panel to manage users and courses

## 🔍 What's Included

### Frontend
✅ 8 fully functional HTML pages
✅ Responsive CSS styling (mobile-first)
✅ Complete JavaScript functionality
✅ Form validation
✅ API integration

### Backend
✅ Express.js server with CORS
✅ MongoDB models and schemas
✅ JWT authentication
✅ RESTful API endpoints
✅ Error handling
✅ Role-based access control

### Database
✅ Pre-seeded with sample data
✅ 4 sample users (different roles)
✅ 4 sample courses
✅ 4 sample enrollments

## 🎯 Key Features

- ✅ User authentication with JWT
- ✅ Course browsing and enrollment
- ✅ Progress tracking
- ✅ User dashboard
- ✅ Admin management panel
- ✅ Responsive design
- ✅ Form validation
- ✅ Error handling
- ✅ Role-based access

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## ❌ Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
lsof -i :5000  # macOS/Linux

# Or try different port
PORT=5001 npm start
```

### Cannot connect to MongoDB
```bash
# Verify MongoDB is running
mongo  # or mongosh

# If using local MongoDB, ensure mongod service is running
# macOS: brew services start mongodb-community
# Windows: Check MongoDB service in Services
```

### Frontend not loading
```bash
# Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
# Hard reload (Ctrl+F5 or Cmd+Shift+R)
# Check browser console for errors (F12)
```

### CORS errors
- Ensure backend is running on port 5000
- Check API_BASE_URL in frontend/js/api.js
- Make sure frontend is accessing correct backend URL

## 📚 Documentation Files

- `README.md` - Full documentation
- `QUICKSTART.md` - This file
- Code comments throughout the project

## 🚀 Next Steps

1. **Customize** - Modify colors, logos, and content
2. **Add Features** - Implement video uploads, reviews, etc.
3. **Deploy** - Deploy backend to Heroku/AWS and frontend to Netlify/Vercel
4. **Scale** - Add more courses and users

## 💬 Need Help?

Check the README.md for detailed information on:
- Project structure
- API endpoints
- Database schemas
- Security features
- Configuration options

Good luck with EduLearn! 🎓
