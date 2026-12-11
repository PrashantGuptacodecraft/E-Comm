import Course from "../models/course.model.js";
import { v2 as cloudinary } from 'cloudinary';
const createCourse = async (req, res) => {
  const { title, description, price} = req.body;
  const { image } = req.files || {}; // Access the uploaded file from req.files
  if (!image || Object.keys(req.files).length === 0) {
    return res.status(400).json({ error: "Image file is required" });
  }

  try {
    if (!title || !description || price == null || !image) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const allowedImageTypes = ["image/jpg", "image/jpeg", "image/png"];
    if (!allowedImageTypes.includes(image.mimetype)) {
      return res.status(400).json({ error: "Invalid image type. Only JPG, JPEG, and PNG are allowed." });
    }

// Upload the image to Cloudinary
    const cloud_response = await cloudinary.uploader.upload(image.tempFilePath, {
      folder: "courses", // Optional: specify a folder in Cloudinary
    });
    if (!cloud_response || !cloud_response.secure_url || !cloud_response.public_id) {
      return res.status(500).json({ error: "Failed to upload image to Cloudinary" });
    }


    const newCourse = new Course({
      title,
      description,
      price,
      image:{
        public_id: cloud_response.public_id,
        url: cloud_response.secure_url,
      }
    });

    await newCourse.save();
    res.status(201).json({ message: "Course created successfully", course: newCourse });
  } catch (error) {
    console.error("Error creating course:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
export { createCourse };



export const updateCourse = async (req, res) => {
  const { courseId } = req.params;
  const { title, description, price } = req.body;

  try {
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    const image = course.image;

    const updatedCourse = await Course.updateOne(
      { _id: courseId },
      {
        title,
        description,
        price,
        image: {
          public_id: image?.public_id,
          url: image?.url,
        },
      }
    );

    res.status(200).json({
      message: "Course updated successfully",
      course: updatedCourse,
    });

  } catch (error) {
    console.error("Error updating course:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const deleteCourse = async (req, res) => {
  const { courseId } = req.params;  


  try {
    const course = await Course.findById(courseId);
   

    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    await Course.deleteOne({ _id: courseId });
    res.status(200).json({ message: "Course deleted successfully" });
  } catch (error) {
    console.error("Error deleting course:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


export const getCourse = async (req, res) => {
  try{
const courses = await Course.find({});
    res.status(200).json({ courses });
  }
  catch (error) {
    console.error("Error fetching courses:", error);
    res.status(500).json({ error: "Internal server error" });
  }

}

export  const courseDetails = async (req, res) => {
  const { courseId } = req.params;
  try {
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }
    res.status(200).json({ course });
  } catch (error) {
    console.error("Error fetching course details:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


///Purchase course
import Purchase from "../models/purchase.model.js";
export const buyCourse = async (req, res) => {
  const { courseId } = req.params;
  const userId = req.userId;

  try {
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }
    const existingPurchase=await Purchase.findOne({ userId, courseId });
    if (existingPurchase) {
      return res.status(400).json({ error: "Course already purchased" });
    }

const newPurchase = new Purchase({
      userId,
      courseId,
    });
    await newPurchase.save();
    res.status(201).json({ message: "Course purchased successfully",newPurchase });
  }
  catch (error) {
    console.error("Error buying course:", error);
    res.status(500).json({ error: "Internal server error" });
  }

}
