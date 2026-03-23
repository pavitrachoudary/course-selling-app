const { Admin } = require("../db");

async function adminAuth(req, res, next) {
  // take from headers OR body (fallback)
  const username = req.headers.username || req.body.username;
  const password = req.headers.password || req.body.password;

  console.log("USERNAME:", username);
  console.log("PASSWORD:", password);

  const admin = await Admin.findOne({ username, password });

  if (admin) {
    next();
  } else {
    res.status(403).json({ message: "Admin auth failed" });
  }
}

module.exports = adminAuth;