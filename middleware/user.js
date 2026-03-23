const { User } = require("../db");

async function userAuth(req, res, next) {
  const username = req.headers.username || req.body.username;
  const password = req.headers.password || req.body.password;

  const user = await User.findOne({ username, password });

  if (user) {
    req.user = user;
    next();
  } else {
    res.status(403).json({ message: "User auth failed" });
  }
}

module.exports = userAuth;