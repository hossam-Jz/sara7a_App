import { TooManyRequestException } from "../Utils/responses/error.responses.js";

// Simple in-memory fixed-window limiter, one independent bucket per instance
// so different route groups can have different limits:
//   app.use(customRateLimiter())                                   // generous global
//   router.post("/login", customRateLimiter({ limit: 20, windowMs: 15 * 60 * 1000 }), ...)
// Note: in-memory state is per-process; use a shared store (e.g. Redis)
// if the app ever runs multiple instances.
export const customRateLimiter = ({ limit = 300, windowMs = 2 * 60 * 1000 } = {}) => {
  const ipRequests = new Map(); // ip -> { count, startTime }

  return (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();
    const entry = ipRequests.get(ip);

    if (!entry || now - entry.startTime >= windowMs) {
      ipRequests.set(ip, { count: 1, startTime: now });
      return next();
    }

    entry.count++;
    if (entry.count > limit) {
      throw TooManyRequestException({
        message: "Too Many Requests, please try again later",
      });
    }
    return next();
  };
};
