# EduLearn - Educational Platform

A complete, fully functional educational web platform with frontend, backend, and database integration.

## 📋 Features

### User Management
- User registration and login (Student, Instructor, Admin)
- JWT-based authentication
- User profiles with bio and avatar
- Role-based access control

### Course Management
- Create, read, update, delete courses
- Course categorization and difficulty levels
- Course content with lessons
- Student enrollment in courses
- Progress tracking

### Dashboard & Analytics
- Student dashboard with enrolled courses
- Progress tracking for each course
- Learning statistics
- User profile management

### Admin Panel
- User management (view, edit roles, delete)
- Course management (view, publish, delete)
- Platform statistics
- Admin-only features

### Frontend Pages
1. **Home** - Landing page with featured courses
2. **Login** - User authentication
3. **Register** - New user signup with role selection
4. **Courses** - Browse all courses with filtering
5. **Course Details** - View full course information
6. **Dashboard** - User learning dashboard
7. **Profile** - User profile management
8. **Admin Panel** - Administrative functions

### Form Validation
- Email validation
- Password strength requirements
- Required field validation
- Real-time error messages
- Confirmation password matching

### Styling
- Fully responsive design (mobile, tablet, desktop)
- Modern UI with flexbox and CSS grid
- Smooth animations and transitions
- Consistent color theme
- Professional layout

## 🏗️ Project Structure

```
EducationPlatform/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection setup
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── courseController.js  # Course operations
│   │   └── userController.js    # User management
│   ├── middleware/
│   │   ├── auth.js              # JWT verification & authorization
│   │   └── errorHandler.js      # Error handling middleware
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── Course.js            # Course schema
│   │   └── Enrollment.js        # Enrollment tracking
│   ├── routes/
│   │   ├── auth.js              # Authentication endpoints
│   │   ├── courses.js           # Course endpoints
│   │   └── users.js             # User endpoints
│   ├── seedData/
│   │   └── seed.js              # Database seeding script
│   ├── package.json             # Dependencies
│   ├── .env.example             # Environment variables template
│   └── server.js                # Main server file
│
└── frontend/
    ├── pages/
    │   ├── login.html           # Login page
    │   ├── register.html        # Registration page
    │   ├── courses.html         # Browse courses
    │   ├── course-details.html  # Course details
    │   ├── dashboard.html       # User dashboard
    │   ├── profile.html         # User profile
    │   └── admin-panel.html     # Admin panel
    ├── css/
    │   └── style.css            # All styles (responsive)
    ├── js/
    │   ├── api.js               # API helper functions
    │   ├── home.js              # Home page logic
    │   ├── login.js             # Login page logic
    │   ├── register.js          # Registration logic
    │   ├── courses.js           # Courses page logic
    │   ├── course-details.js    # Course details logic
    │   ├── dashboard.js         # Dashboard logic
    │   ├── profile.js           # Profile page logic
    │   └── admin.js             # Admin panel logic
    └── index.html               # Home page
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Modern web browser

### Backend Setup

1. **Install MongoDB**
   - Download from https://www.mongodb.com/try/download/community
   - Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

2. **Navigate to backend directory**
   ```bash
   cd EducationPlatform/backend
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Configure environment variables**
   ```bash
   # Create .env file by copying .env.example
   cp .env.example .env
   
   # Edit .env with your MongoDB URI and JWT secret
   ```

5. **Seed the database (optional)**
   ```bash
   npm run seed
   ```

6. **Start the server**
   ```bash
   npm start
   # Or for development with auto-reload:
   npm run dev
   ```

Server will run on `http://localhost:5000`

### Frontend Setup

1. **Open a terminal in the frontend directory**
   ```bash
   cd EducationPlatform/frontend
   ```

2. **Start a local server**
   - Option 1: Use Python
     ```bash
     python -m http.server 8000
     ```
   - Option 2: Use Node.js http-server
     ```bash
     npm install -g http-server
     http-server
     ```
   - Option 3: Use VS Code Live Server extension

3. **Access the application**
   - Open browser and go to `http://localhost:8000` (or your server port)

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses` - Create course (instructor/admin)
- `PUT /api/courses/:id` - Update course (instructor/admin)
- `DELETE /api/courses/:id` - Delete course (instructor/admin)
- `POST /api/courses/:id/enroll` - Enroll in course (student)
- `GET /api/courses/user/enrolled` - Get user's courses
- `PUT /api/courses/:id/progress` - Update course progress

### Users
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update profile
- `DELETE /api/users/:id` - Delete user (admin)
- `PUT /api/users/:id/role` - Update user role (admin)
- `GET /api/users/:id/dashboard` - Get user dashboard

## 🔐 Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Role-based access control
- Input validation on frontend and backend
- Protected API routes
- Error handling and validation messages

## 📝 Database Schemas

### User Schema
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: ['student', 'instructor', 'admin'],
  bio: String,
  profilePicture: String,
  isActive: Boolean,
  createdAt: Date
}
```

### Course Schema
```javascript
{
  title: String,
  description: String,
  content: [{ title, videoUrl, text, duration }],
  author: ObjectId (User),
  category: String,
  level: ['Beginner', 'Intermediate', 'Advanced'],
  price: Number,
  rating: Number,
  enrolledStudents: Number,
  duration: Number,
  isPublished: Boolean,
  createdAt: Date
}
```

### Enrollment Schema
```javascript
{
  userId: ObjectId (User),
  courseId: ObjectId (Course),
  enrollmentDate: Date,
  progress: Number (0-100),
  completedLessons: [{ lessonId, completedAt }],
  status: ['enrolled', 'completed', 'dropped'],
  createdAt: Date
}
```

## 💡 Sample Test Credentials

After running the seed script:

**Student:**
- Email: `student1@example.com`
- Password: `password123`

**Instructor:**
- Email: `instructor@example.com`
- Password: `password123`

**Admin:**
- Email: `admin@example.com`
- Password: `admin123`

## 🎨 Design Features

- **Responsive**: Works on mobile, tablet, and desktop
- **Modern UI**: Clean, professional design
- **Intuitive Navigation**: Easy to navigate between pages
- **Color Scheme**: Blue and green gradient primary colors
- **Animations**: Smooth transitions and hover effects
- **Typography**: Clear, readable fonts
- **Spacing**: Well-organized layout with proper spacing
- **Dark Navigation**: Dark navbar with white text
- **Cards**: Organized information in card components

## 🧪 Testing

### Manual Testing Checklist
- [ ] Register new user
- [ ] Login with credentials
- [ ] Browse courses
- [ ] Enroll in a course
- [ ] View enrolled courses in dashboard
- [ ] Update profile information
- [ ] View course details
- [ ] Admin: Manage users and courses
- [ ] Admin: View platform statistics
- [ ] Logout and login again

## 🔧 Configuration

Edit `.env` file in backend directory:

```
PORT=5000                                    # Server port
MONGODB_URI=mongodb://localhost:27017/db    # MongoDB connection
JWT_SECRET=your_secret_key                  # JWT signing key
JWT_EXPIRE=7d                               # Token expiration
NODE_ENV=development                        # Environment
```

## 📦 Dependencies

### Backend
- express - Web framework
- mongoose - MongoDB ORM
- bcryptjs - Password hashing
- jsonwebtoken - JWT handling
- dotenv - Environment variables
- cors - Cross-origin support
- express-validator - Input validation

### Frontend
- Vanilla JavaScript (no frameworks required)
- HTML5
- CSS3

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- Verify connection string format

### CORS Errors
- Ensure backend server is running
- Check API_BASE_URL in frontend/js/api.js
- Enable CORS in Express server

### Cannot Login
- Verify credentials in database
- Check JWT_SECRET matches
- Clear browser localStorage and try again

### Styling Not Loading
- Clear browser cache (Ctrl+Shift+Delete)
- Verify CSS file path is correct
- Check file permissions

## 📄 License

This project is open source and available under the MIT License.

## 👥 Support

For issues or questions, please refer to the code comments or create an issue in the repository.

---

**Built with ❤️ - EduLearn Educational Platform**
#   M r . M o h a m e d . Y o u s r y  
 