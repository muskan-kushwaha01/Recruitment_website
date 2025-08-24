// routes/auth.js
const express = require("express");
const passport = require("passport");

const router = express.Router();

// @desc   Auth with Google
// @route  GET /auth/google
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// @desc   Google auth callback
// @route  GET /auth/google/callback
router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    // Redirect to frontend after successful login
    res.redirect("http://localhost:5173/");
  }
);

// @desc   Logout user
// @route  GET /auth/logout
router.get("/logout", (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    // Clear session & redirect
    req.session.destroy(() => {
      res.redirect("http://localhost:5173/");
    });
  });
});

// @desc   Get current user (for frontend session check)
// @route  GET /auth/user
router.get("/user", (req, res) => {
  if (req.user) {
    res.json({ user: req.user });
  } else {
    res.json({ user: null });
  }
});

module.exports = router;
