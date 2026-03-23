const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/course-app");
const Admin = mongoose.model("Admin", {
  username: String,
  password: String
});

const User = mongoose.model("User", {
  username: String,
  password: String,
  purchasedCourses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course"
  }]
});

const Course = mongoose.model("Course", {
  title: String,
  description: String,
  price: Number,
  imageLink: String,
  published: Boolean
});

module.exports = {
  Admin,
  User,
  Course
};