const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5,
  message: {
    error: "Rate limit exceeded. Max 5 notes per minute allowed."
  }
});

module.exports = limiter;
