const express = require("express");
const app = express();

const { Admin, User, Course } = require("./db");
const adminAuth = require("./middleware/admin");
const userAuth = require("./middleware/user");

app.use(express.json());

/* ========= ADMIN ROUTES ========= */

// Admin Signup
app.post("/admin/signup", async (req, res) => {
  const { username, password } = req.body;

  await Admin.create({ username, password });

  res.json({ message: "Admin created successfully" });
});

// Create Course
app.post("/admin/courses", adminAuth, async (req, res) => {
  const { title, description, price, imageLink } = req.body;

  const course = await Course.create({
    title,
    description,
    price,
    imageLink,
    published: true
  });

  res.json({
    message: "Course created successfully",
    courseId: course._id
  });
});

// Get Courses (Admin)
app.get("/admin/courses", adminAuth, async (req, res) => {
  const courses = await Course.find();
  res.json({ courses });
});
app.get("/debug/admins", async (req, res) => {
  const admins = await Admin.find();
  res.json(admins);
});
/* ========= USER ROUTES ========= */

// User Signup
app.post("/users/signup", async (req, res) => {
  const { username, password } = req.body;

  await User.create({
    username,
    password,
    purchasedCourses: []
  });

  res.json({ message: "User created successfully" });
});

// Get Courses
app.get("/users/courses", userAuth, async (req, res) => {
  const courses = await Course.find({ published: true });
  res.json({ courses });
});

// Purchase Course
app.post("/users/courses/:courseId", userAuth, async (req, res) => {
  const courseId = req.params.courseId;

  await User.updateOne(
    { username: req.user.username },
    { $push: { purchasedCourses: courseId } }
  );

  res.json({ message: "Course purchased successfully" });
});

// Get Purchased Courses
app.get("/users/purchasedCourses", userAuth, async (req, res) => {
  const user = await User.findOne({
    username: req.user.username
  }).populate("purchasedCourses");

  res.json({
    purchasedCourses: user.purchasedCourses
  });
});

/* ========= SERVER ========= */

app.listen(3000, () => {
  console.log("Server running on port 3000");
});