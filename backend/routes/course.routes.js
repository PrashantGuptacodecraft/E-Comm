import express from "express";
const router = express.Router();
import { createCourse,updateCourse,deleteCourse,courseDetails } from "../controllers/course.controller.js";


router.post("/create", createCourse);
router.put("/update/:courseId", updateCourse);
router.delete("/delete/:courseId", deleteCourse);
router.get("/:courseId", courseDetails);


export default router;