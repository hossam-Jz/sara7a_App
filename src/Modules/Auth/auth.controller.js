import { Router } from "express";
import * as authService from "./auth.service.js";
import * as authValidation from "./auth.validation.js";
import { validation } from "../../Middlewares/validation.middleware.js";
import { authentication } from "../../Middlewares/authentication.middleware.js";
import { tokenTypeEnum } from "../../Utils/enums/user.enum.js";
import { customRateLimiter } from "../../Middlewares/rate-limit-middleware.js";

// stricter limit on credential/OTP endpoints (brute-force protection)
const authLimiter = customRateLimiter({ limit: 20, windowMs: 15 * 60 * 1000 });
const router = Router();

router.post("/signup", authLimiter,validation(authValidation.signupSchema) ,authService.signup);
router.post("/login", authLimiter, validation(authValidation.loginSchema), authService.login);
router.patch("/confirmEmail", authLimiter, validation(authValidation.confirmEmailSchema), authService.confirmEmail);
router.patch("/forgetPassword", authLimiter, validation(authValidation.forgetPasswordSchema), authService.forgetPassword);
router.patch("/resetPassword", authLimiter, validation(authValidation.resetPasswordSchema), authService.resetPassword);
router.post("/social-login",authService.loginWithGoogle);
router.post("/refresh-token",authentication({ tokenType: tokenTypeEnum.REFRESH }),authService.refreshToken);
router.post("/logout",authentication({ tokenType: tokenTypeEnum.ACCESS }),validation(authValidation.logoutSchema),authService.logout);
router.post("/logout-with-redis",authentication({tokenType:tokenTypeEnum.ACCESS}),authService.logoutWithRedis);
export default router;
 