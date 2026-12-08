import express from "express";
import {
  registerStudent,
  loginStudent,
  getStudents,
  addStudent,
  getStudent,
  updateStudent,
  deleteStudent,
  getProfile
} from "../controller/studentController.js";
import upload from "../middleware/upload.js";

import validateSchema from "../middleware/validateSchema.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import authMiddleware from "../middleware/authMiddleware.js";



const router = express.Router();

// router.post("/", upload.single("file"), validateSchema, addStudent);
router.post("/register", registerStudent);
//public route
router.post("/login", loginStudent);
// Protected route
router.get("/profile", authMiddleware, getProfile);

router.post("/logout", (req, res) => {
  
  res.clearCookie("token", {
    httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    });
    
    res.json({
      success: true,
      message: "Logout successful"
    });
  });
//   // Admin only
// router.post(
//   "/",
//   authMiddleware,
//   roleMiddleware("admin"),
//   addStudent
// );
// // Admin and student can access list
// router.get(
//   "/",
//   authMiddleware,
//   roleMiddleware("admin", "student"),
//   getStudents
// );

// router.put(
//   "/:id",
//   authMiddleware,
//   roleMiddleware("admin"),
//   updateStudent
// );
// router.delete(
//   "/:id",
//   authMiddleware,
//   roleMiddleware("admin"),
//   deleteStudent
// );

router.post("/",addStudent);

router.get("/",getStudents);

router.put("/:id",updateStudent);
router.delete("/:id",deleteStudent);
router.get("/:id", getStudent);
  
  // router.post("/upload", upload.single("file"), (req, res) => {
    //   if (!req.file) {
//     return res.status(400).json({ message: "No file uploaded" });
//   }else{
//     return res.status(200).json({ message: "File uploaded successfully",
//        file: req.file });
//   }
// });

export default router;