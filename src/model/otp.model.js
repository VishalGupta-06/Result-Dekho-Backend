import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  studentID: {
    type: String,
    required: true,
     uppercase: true, 
    trim: true, 
  },

  otp: {
    type: Number,
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
    expires: 300,
  },
});

export const OTP = mongoose.model("OTP", otpSchema);