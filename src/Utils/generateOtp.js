import { randomInt } from "node:crypto";

export function generateOTP() {
  // crypto.randomInt instead of Math.random: an OTP that can be predicted is
  // not much of an OTP
  return String(randomInt(100000, 1000000));
}
