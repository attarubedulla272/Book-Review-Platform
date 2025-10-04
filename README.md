# 📚 Book Review Platform - Complete MERN Stack Application

A comprehensive Book Review Platform where users can sign up, log in, add books, and review books. This application demonstrates full-stack development skills with MongoDB, Express, React, and Node.js.

## 🎯 Assignment Completion Status

✅ **ALL CORE REQUIREMENTS IMPLEMENTED**  
✅ **ALL BONUS FEATURES IMPLEMENTED**  
✅ **PRODUCTION-READY APPLICATION**

## ✨ Features

### 🔐 Core Features
- **User Authentication**: JWT-based authentication with password hashing
- **Book Management**: Complete CRUD operations with pagination (5 books per page)
- **Review System**: 1-5 star ratings with text reviews and average calculation
- **Protected Routes**: Middleware for authentication and authorization
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Real-time Updates**: Dynamic rating calculations and review counts

### 🌟 Bonus Features
- **Search & Filter**: Search by title/author/description, filter by genre
- **Advanced Sorting**: Sort by date, title, published year
- **Rating Charts**: Visual rating distribution using Recharts
- **Dark/Light Mode**: Toggle between dark and light themes with system preference detection
- **Responsive Design**: Mobile-first approach with modern UX
- **Comprehensive Validation**: Client and server-side validation
- **Error Handling**: Detailed error messages and loading states
- **Postman Collection**: Complete API testing suite

## 🛠 Tech Stack

- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt
- **Frontend**: React, React Router, Context API, Axios, Tailwind CSS
- **Database**: MongoDB Atlas (with local MongoDB support)
- **Additional**: Recharts for data visualization, Express Validator
- **Development**: Nodemon, ESLint, PostCSS

## 📁 Project Structure

```
book-review-platform/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema with bcrypt
│   │   ├── Book.js          # Book schema with relationships
│   │   └── Review.js        # Review schema with constraints
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── books.js         # Book CRUD routes
│   │   └── reviews.js       # Review CRUD routes
│   ├── controllers/
│   │   ├── authController.js    # Auth logic
│   │   ├── bookController.js    # Book operations
│   │   └── reviewController.js  # Review operations
│   ├── middleware/
│   │   ├── auth.js          # JWT authentication
│   │   └── validation.js    # Input validation
│   ├── server.js           # Express server setup
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js        # Navigation component
│   │   │   ├── StarRating.js    # Rating component
│   │   │   ├── ProtectedRoute.js # Route protection
│   │   │   └── RatingChart.js   # Chart visualization
│   │   ├── pages/
│   │   │   ├── Home.js          # Book listing with pagination
│   │   │   ├── Login.js         # Login form
│   │   │   ├── Signup.js        # Registration form
│   │   │   ├── BookDetails.js   # Book details & reviews
│   │   │   ├── AddBook.js       # Add new book
│   │   │   ├── EditBook.js      # Edit existing book
│   │   │   └── Profile.js       # User profile & stats
│   │   ├── context/
│   │   │   └── AuthContext.js   # Authentication state
│   │   ├── utils/
│   │   │   └── api.js           # API configuration
│   │   ├── App.js              # Main app component
│   │   └── index.css           # Tailwind CSS styles
│   ├── public/
│   └── package.json
├── Book Review API.postman_collection.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd book-review-platform
```

2. **Backend Setup**
```bash
cd backend
npm install
```

3. **Create environment file**
```bash
# Create .env file in backend directory
MONGODB_URI=mongodb://localhost:27017/bookreview
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
```

4. **Start Backend Server**
```bash
npm run dev
# Server runs on http://localhost:5000
```

5. **Frontend Setup** (in new terminal)
```bash
cd frontend
npm install
```

6. **Start Frontend Server**
```bash
npm start
# App runs on http://localhost:3000
```

### 🎯 Test Credentials
- **Email**: test@gmail.com
- **Password**: password123

## 📊 Sample Data

The application comes with **19 sample books** across **11 genres**:

- **Fantasy**: Harry Potter, Lord of the Rings, Chronicles of Narnia
- **Fiction**: Great Gatsby, To Kill a Mockingbird, The Alchemist
- **Science Fiction**: 1984, Dune
- **Romance**: Pride and Prejudice, The Notebook
- **Mystery**: The Da Vinci Code
- **Thriller**: Various thriller novels
- **Horror**: The Shining
- **Comedy**: Hitchhiker's Guide to the Galaxy
- **Biography**: Steve Jobs
- **History**: The Art of War
- **Drama**: The Road

## 🔌 API Documentation

### Authentication Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| POST | `/api/auth/signup` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |

### Book Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| GET | `/api/books` | Get all books (paginated) | No |
| GET | `/api/books/:id` | Get book by ID | No |
| POST | `/api/books` | Create new book | Yes |
| PUT | `/api/books/:id` | Update book (creator only) | Yes |
| DELETE | `/api/books/:id` | Delete book (creator only) | Yes |

### Review Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| GET | `/api/reviews/book/:bookId` | Get reviews for a book | No |
| POST | `/api/reviews/book/:bookId` | Add review | Yes |
| PUT | `/api/reviews/:id` | Update review (author only) | Yes |
| DELETE | `/api/reviews/:id` | Delete review (author only) | Yes |
| GET | `/api/reviews/user/my-reviews` | Get user's reviews | Yes |

### Query Parameters
- **Books**: `?page=1&limit=5&search=query&genre=genre&sortBy=field&sortOrder=asc/desc`
- **Pagination**: `?page=1&limit=5`
- **Search**: `?search=harry potter`
- **Filter**: `?genre=Fantasy`
- **Sort**: `?sortBy=title&sortOrder=asc`

## 🗄️ Database Schema

### User Schema
```javascript
{
  name: String (required, 2-50 chars),
  email: String (required, unique, validated),
  password: String (required, min 6 chars, hashed with bcrypt),
  createdAt: Date,
  updatedAt: Date
}
```

### Book Schema
```javascript
{
  title: String (required, 1-100 chars),
  author: String (required, 1-50 chars),
  description: String (required, 10-1000 chars),
  genre: String (required, 1-30 chars),
  year: Number (required, 1000-current year),
  addedBy: ObjectId (ref: User, required),
  createdAt: Date,
  updatedAt: Date
}
```

### Review Schema
```javascript
{
  bookId: ObjectId (ref: Book, required),
  userId: ObjectId (ref: User, required),
  rating: Number (required, 1-5),
  reviewText: String (required, 10-500 chars),
  createdAt: Date,
  updatedAt: Date
}
```

### Database Features
- **Indexes**: Optimized for search performance
- **Constraints**: Unique email, one review per user per book
- **Relationships**: Proper foreign key references
- **Validation**: Schema-level data validation

## 🚀 Deployment Guide

### Backend Deployment (Render/Heroku/AWS)
1. **Connect Repository**: Link your GitHub repository
2. **Environment Variables**:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_production_jwt_secret
   PORT=5000
   ```
3. **Build Command**: `npm install`
4. **Start Command**: `npm start`

### Frontend Deployment (Vercel/Netlify)
1. **Connect Repository**: Link your GitHub repository
2. **Build Command**: `npm run build`
3. **Publish Directory**: `build`
4. **Environment Variables**:
   ```
   REACT_APP_API_URL=your_backend_url
   ```

### MongoDB Atlas Setup
1. Create cluster on MongoDB Atlas
2. Get connection string
3. Update `MONGODB_URI` in environment variables
4. Whitelist IP addresses

## 🧪 Testing

### Postman Collection
Import `Book Review API.postman_collection.json` into Postman for comprehensive API testing.

### Manual Testing
1. **Authentication**: Test signup/login flows
2. **Books**: Test CRUD operations with different users
3. **Reviews**: Test review creation, editing, deletion
4. **Search**: Test search and filter functionality
5. **Pagination**: Test pagination across multiple pages

## 📱 Features Demo

### 🔍 Search & Filter
- **Search**: Type in search box to find books by title, author, or description
- **Filter**: Use genre dropdown to filter books by category
- **Sort**: Sort by date, title, or published year

### ⭐ Review System
- **Rate Books**: 1-5 star rating system
- **Write Reviews**: Detailed text reviews (10-500 characters)
- **Edit/Delete**: Manage your own reviews
- **Average Rating**: Dynamic calculation displayed on book cards

### 📊 Analytics
- **Rating Charts**: Visual distribution of ratings using Recharts
- **User Stats**: Profile page shows books added and reviews written
- **Real-time Updates**: Ratings and counts update immediately

### 🌙 Dark Mode
- **Theme Toggle**: Switch between light and dark modes
- **System Preference**: Automatically detects user's system theme preference
- **Persistent Storage**: Theme preference saved in localStorage
- **Smooth Transitions**: Animated transitions between themes
- **Complete Coverage**: All components support both light and dark themes

## 🏆 Assignment Completion

### ✅ Core Requirements (100% Complete)
- [x] User authentication with JWT tokens and password hashing
- [x] Book Management system with CRUD operations
- [x] Review System with ratings and text reviews
- [x] React frontend with multiple pages
- [x] Protected routes and middleware for authentication
- [x] MongoDB Atlas with proper schema design
- [x] Pagination for books list (5 books per page)
- [x] Calculate and display average ratings dynamically

### ✅ Bonus Features (100% Complete)
- [x] Search & Filter functionality
- [x] Sorting capabilities
- [x] Charts for rating distribution
- [x] Dark/Light mode toggle with system preference detection
- [x] Responsive design
- [x] Postman collection
- [x] Comprehensive error handling
- [x] Loading states and UX improvements

### ✅ Technical Excellence
- [x] Clean code structure and MVC architecture
- [x] Comprehensive validation (client & server-side)
- [x] Error handling and user feedback
- [x] Security best practices (JWT, bcrypt, input validation)
- [x] Performance optimization (indexes, pagination)
- [x] Modern UI/UX with Tailwind CSS

## 🎯 Live Demo

**Frontend**: http://localhost:3000  
**Backend API**: http://localhost:5000  
**Test Account**: test@gmail.com / password123

## 📞 Support

For questions or issues:
1. Check the API documentation above
2. Review the Postman collection
3. Test with the provided sample data
4. Verify environment variables are set correctly

## 📄 License

This project is created for educational purposes as part of a MERN stack assignment.

---

**🎉 Assignment Status: COMPLETE**  
**📅 Deadline: October 5, 2025**  
**✅ All Requirements Met + Bonus Features Implemented**
