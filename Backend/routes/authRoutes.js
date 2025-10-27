const express = require("express");
const passport = require("passport");
const User = require("../models/user");
const { loginSchema } = require("../Validation/LoginSchema");
const router = express.Router();

router.get("/checkAuth", (req, res) => {
  if (req.isAuthenticated()) {
    return res
      .status(200)
      .json({ message: "User is authenticated", user: req.user });
  } else {
    return res.status(401).json({ message: "User is not authenticated" });
  }
});

router.get("/checkAdmin", (req, res) => {
  if (req.isAuthenticated() && req.user.role === "admin") {
    return res
      .status(200)
      .json({ message: "User is authenticated", user: req.user });
  } else {
    return res.status(401).json({ message: "User is not authenticated" });
  }
});

router.post("/login", (req, res, next) => {
  console.log(req.body);
  const { error } = loginSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  req.session.regenerate((err) => {
    if (err)
      return res.status(500).json({ message: "Session regeneration failed" });

    passport.authenticate("local", (err, user, info) => {
      if (err) return next(err);
      if (!user) return res.status(401).json({ message: info.message });

      req.logIn(user, async (err) => {
        if (err) return next(err);
        req.session._id = user._id;

        res.status(200).json({
          authenticationStatus: true,
          user: {
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            prfilePic: user.prfilePic,
          },
        });
      });
    })(req, res, next);
  });
});

router.get("/logout", async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  await User.findByIdAndUpdate(req.user._id, {
    otpVerified: false,
  });
  req.logout((err) => {
    if (err) return res.status(500).json({ message: "Logout failed" });

    req.session.destroy(() => {
      res.clearCookie("connect.sid", { path: "/" });
      res.status(200).json({ message: "Logged out successfully" });
    });
  });
});

module.exports = router;
