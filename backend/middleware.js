const express = require("express");
const app = express();
const JWT_SECRET = require("./config.js");
const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const userToken = req.headers.authorization;

  if (!userToken || !userToken.startsWith("Bearer ")) {
    return res.status(403).json({});
  }
  const token = userToken.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.userId) {
      req.userId = decoded.userId;
      next();
    }
  } catch {
    return res.status(403).json({});
  }
}

module.exports = {
    authMiddleware
}