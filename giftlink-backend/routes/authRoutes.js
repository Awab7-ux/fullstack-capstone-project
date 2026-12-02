const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { body, validationResult } = require("express-validator");
const { connectToDatabase } = require("../models/db");
const logger = require("../logger");

const router = express.Router();

function createToken(user) {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET environment variable is required");
  }
  return jwt.sign(
    { email: user.email, firstName: user.firstName, lastName: user.lastName },
    secret,
    { expiresIn: "7d" },
  );
}

function validationErrors(req, res) {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return false;
  }
  res.status(400).json({ errors: errors.array() });
  return true;
}

router.post(
  "/register",
  [
    body("firstName").trim().notEmpty().withMessage("First name is required"),
    body("lastName").trim().notEmpty().withMessage("Last name is required"),
    body("email").isEmail().normalizeEmail().withMessage("A valid email is required"),
    body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
  ],
  async (req, res) => {
    if (validationErrors(req, res)) {
      return;
    }

    try {
      const db = await connectToDatabase();
      const users = db.collection("users");
      const email = req.body.email.toLowerCase();
      if (await users.findOne({ email })) {
        return res.status(409).json({ error: "An account with this email already exists" });
      }

      const user = {
        firstName: req.body.firstName.trim(),
        lastName: req.body.lastName.trim(),
        email,
        password: await bcrypt.hash(req.body.password, 12),
      };
      await users.insertOne(user);
      return res.status(201).json({
        authtoken: createToken(user),
        userName: `${user.firstName} ${user.lastName}`,
        userEmail: user.email,
      });
    } catch (error) {
      logger.error({ err: error }, "Registration failed");
      return res.status(500).json({ error: "Internal server error" });
    }
  },
);

router.post(
  "/login",
  [
    body("email").isEmail().normalizeEmail().withMessage("A valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  async (req, res) => {
    if (validationErrors(req, res)) {
      return;
    }

    try {
      const db = await connectToDatabase();
      const user = await db.collection("users").findOne({ email: req.body.email.toLowerCase() });
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      if (!(await bcrypt.compare(req.body.password, user.password))) {
        return res.status(404).json({ error: "Invalid email or password" });
      }
      return res.json({
        authtoken: createToken(user),
        userName: `${user.firstName} ${user.lastName}`,
        userEmail: user.email,
      });
    } catch (error) {
      logger.error({ err: error }, "Login failed");
      return res.status(500).json({ error: "Internal server error" });
    }
  },
);

router.put(
  "/update",
  [
    body("firstName").trim().notEmpty().withMessage("First name is required"),
    body("lastName").trim().notEmpty().withMessage("Last name is required"),
  ],
  async (req, res) => {
    if (validationErrors(req, res)) {
      return;
    }

    try {
      const authorization = req.get("Authorization") || "";
      const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
      const emailHeader = req.get("email");
      if (!token || !emailHeader) {
        return res.status(401).json({ error: "Authorization and email headers are required" });
      }

      const secret = process.env.JWT_SECRET;
      if (!secret) {
        throw new Error("JWT_SECRET environment variable is required");
      }
      const payload = jwt.verify(token, secret);
      if (typeof payload !== "object" || payload.email !== emailHeader.toLowerCase()) {
        return res.status(401).json({ error: "Invalid authorization" });
      }

      const db = await connectToDatabase();
      const existingUser = await db.collection("users").findOne({ email: payload.email });
      if (!existingUser) {
        return res.status(404).json({ error: "User not found" });
      }

      const user = {
        email: payload.email,
        firstName: req.body.firstName.trim(),
        lastName: req.body.lastName.trim(),
      };
      const result = await db.collection("users").updateOne(
        { email: user.email },
        { $set: { firstName: user.firstName, lastName: user.lastName } },
      );
      if (!result.matchedCount) {
        return res.status(404).json({ error: "User not found" });
      }
      return res.json({
        authtoken: createToken(user),
        userName: `${user.firstName} ${user.lastName}`,
        userEmail: user.email,
      });
    } catch (error) {
      if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
        return res.status(401).json({ error: "Invalid or expired token" });
      }
      logger.error({ err: error }, "Profile update failed");
      return res.status(500).json({ error: "Internal server error" });
    }
  },
);

module.exports = router;
