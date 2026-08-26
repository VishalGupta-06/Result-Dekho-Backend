import { asyncHandler } from "../util/asyncHandler.js";
import { OTP } from "../model/otp.model.js";


const verifyOTP = asyncHandler(async (req, res) => {
  const { registration, OTPPin } = req.body;
  
  if (typeof registration !== "string" || !registration.trim() || !Array.isArray(OTPPin)) {
    return res.status(400).json({
      success: false,
      message: "Registration and OTP are required",
    });
  }

  const studentID = registration.trim().toUpperCase();
  const input = Number(OTPPin.join(""));
  const user = await OTP.findOne({ studentID });

  if (!user) {
    return res.status(300).json({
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
