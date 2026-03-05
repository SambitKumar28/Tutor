const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    phone: String,
    location: String,
    bio: String,
    subjects: [String],
    experience: Number,
    fees: Number,
    mode: {
      type: String,
      enum: ["online", "offline", "both"],
    },
    profileImage: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Teacher", teacherSchema);