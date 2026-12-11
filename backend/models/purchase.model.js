import mongoose from "mongoose";

const PurchaseSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  // purchaseDate: {
  //   type: Date,
  //   default: Date.now,
  // },
});
 
   
 const Purchase=mongoose.model("Purchase", PurchaseSchema);

 export default Purchase;