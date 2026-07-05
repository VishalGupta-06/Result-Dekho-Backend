import mongoose, { Schema } from "mongoose";

const subjectSchema = new Schema(
  {
    subject: {
      type: String,
      required: true,
      trim: true,
    },

    credit: {
      type: Number,
      required: true,
    },

    score: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },
  },
  { _id: false },
);

const semesterSchema = new Schema(
  {
    semester: {
      type: Number,
      required: true,
    },

    sgpa: {
      type: Number,
      required: true,
    },

    cgpa: {
      type: Number,
      required: true,
    },

    result: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },

    subjects: {
      type: [subjectSchema],
      default: [],
    },
  },
  { _id: false },
);

const userSchema = new Schema(
  {
    studentID: {
      type: String,
      required: true,
      unique: true,
      index: true,
      uppercase: true,
      trim: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    batch: {
      type: Number,
      required: true,
    },

    branchFullName: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    branch: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    course: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    rollNo: {
      type: Number,
      required: true,
    },

    marks: {
      type: [semesterSchema],
      default: [],
    },
  },
  { timestamps: false },
);

export const Profile = mongoose.model("Profile", userSchema);
