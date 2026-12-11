import express from "express";
const router = express.Router();
import { createCourse,updateCourse,deleteCourse,courseDetails,buyCourse } from "../controllers/course.controller.js";
import userMiddleware from "../middlewares/user.mid.js";


router.post("/create", createCourse);
router.put("/update/:courseId", updateCourse);
router.delete("/delete/:courseId", deleteCourse);
router.get("/:courseId", courseDetails);
router.post("/buy/:courseId",userMiddleware, buyCourse);

export default router;