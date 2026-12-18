import express from "express";
import {
  login,
  logout,
  signup,
  verifyEmail,
  forgotPassword,
  resetPassword,
  checkAuth,
  resendVerificationCode,
  contactUs,
} from "../controllers/auth.controller.js";
import {
  registerSosDetails,
  updateSosDetails,
  getSosDetails,
} from "../controllers/registerSosDetails.js";
import { getAllSosDetails } from "../controllers/allSosDetails.Controller.js"; // Verify exact casing on disk
import { upload, uploadImage } from "../controllers/cloudinary.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

// Auth routes
router.get("/check-auth", verifyToken, checkAuth);
router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.post("/resend-otp", resendVerificationCode);
router.post("/verify-email", verifyEmail);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.post("/contact-us", contactUs);

// SOS details routes (protected)
router.post("/SosDetailssubmit", verifyToken, registerSosDetails);
router.get("/getSosDetails", verifyToken, getSosDetails);
router.put("/update-sos-details", verifyToken, updateSosDetails);
router.get("/allSosDetails", verifyToken, getAllSosDetails);

// Image upload (protected + clean JSON error handling)
router.post(
  "/upload",
  verifyToken,
  (req, res, next) => {
    upload.single("image")(req, res, (err) => {
      if (err) {
        return res.status(400).json({ success: false, message: err.message });
      }
      next();
    });
  },
  uploadImage
);

export default router;
