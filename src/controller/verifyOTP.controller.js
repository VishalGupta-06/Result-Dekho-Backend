import { asyncHandler } from "../util/asyncHandler.js";
import { OTP } from "../model/otp.model.js";


const verifyOTP = asyncHandler(async (req, res) => {
  const { registration, OTPPin } = req.body;

  if (typeof registration !== "string" || !registration.trim()) {
    return res.status(400).json({
      success: false,
      message: "Registration is required",
    });
  }

  const otpText = Array.isArray(OTPPin)
    ? OTPPin.join("")
    : typeof OTPPin === "number" || typeof OTPPin === "string"
      ? String(OTPPin).trim()
      : "";

  if (!/^\d{6}$/.test(otpText)) {
    return res.status(400).json({
      success: false,
      message: "A valid 6-digit OTP is required",
    });
  }

  const studentID = registration.trim().toUpperCase();
  const input = Number(otpText);
  const user = await OTP.findOne({ studentID });

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "OTP expired or invalid",
    });
  }

  if (user.otp !== input) {
    return res.status(400).json({
      success: false,
      message: "Incorrect OTP",
    });
  }

  await OTP.deleteOne({ studentID });

  return res.json({
    success: true,
    message: "OTP verified successfully",
  });
});

export {verifyOTP}
