 import { Router } from "express";
 import { changeCurrentPassword, forgotPasswordRequest, getCurrentUser, login, logoutUser, refreshAccessToken, registerUser, resendEmailVerification, resetForgotPassword, verifyEmail } from "../controllers/authcontroller.js";
 import { validate } from "../middlewares/validatormdlw.js";
 import { userChangeCurrentPasswordValidatior, userLoginValidator, userForgotPasswordValidator, userResetForgotPasswordValidator, userRegisterValidator } from "../validators/index.js";
 import{verifyJWT} from "../middlewares/auth.middleware.js"

 const router = Router();
 // unsecured route
router.route("/register").post( registerUser);
 
router.route("/login").post(userLoginValidator(), validate, login);
router.route("/verify-email/:verficationToken").get(verifyEmail);

router.route("/refresh-token").post(refreshAccessToken)
router.route("/forgot-password").post(userForgotPasswordValidator() , validate ,  forgotPasswordRequest)
 
router.route("/reset-password/:resetToken").post( userResetForgotPasswordValidator() , validate ,resetForgotPassword)

// secure routes
router.route("/logout").post(verifyJWT,logoutUser);
router.route("/current-user").post(verifyJWT, getCurrentUser);
router.route("/change-password").post(verifyJWT, userChangeCurrentPasswordValidatior(), validate , changeCurrentPassword);
router.route("/resend-email-verification").post(verifyJWT , resendEmailVerification)

  export default router ; 