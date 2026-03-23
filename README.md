# Course Selling Backend

This is a backend application for a course selling platform similar to Udemy.

## Features

- Admin signup
- Admin can create courses
- Users can signup
- Users can view courses
- Users can purchase courses
- Users can view purchased courses

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

## API Routes

### Admin
- POST /admin/signup
- POST /admin/courses
- GET /admin/courses

### User
- POST /users/signup
- GET /users/courses
- POST /users/courses/:courseId
- GET /users/purchasedCourses

## How to Run

1. Start MongoDB
2. Run server:
