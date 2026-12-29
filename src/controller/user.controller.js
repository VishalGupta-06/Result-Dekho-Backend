import { asyncHandler } from "../util/asyncHandler.js";
import { apiError } from "../util/apiError.js";
import { User } from "../model/user.model.js";
import uploadOnCloudinary from "../util/cloudinary.js";
import { apiResponse } from "../util/apiResponse.js";
import { generateToken } from "../util/generateToken.js";
import bcrypt from "bcrypt";
import { Profile } from "../model/profile.model.js";


const registerUser = asyncHandler(async (req, res) => {
  const { registration, password } = req.body;

  if (typeof registration !== "string" || !registration.trim()) {
    throw new apiError(400, "Registration is required");
  }

  if (typeof password !== "string" || !password.trim()) {
    throw new apiError(400, "Password is required");
  }

  const studentID = registration.trim().toUpperCase();
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.findOneAndUpdate(
    { studentID },
    {
      $set: {
        password: hashedPassword,
      },
    },
    {
      upsert: true,
      returnDocument: "after",
      runValidators: true,
    },
  );

  const { accessToken, refreshToken } = await generateToken(user._id);

   const userData = await Profile.findOne({
    studentID,
  }).select("-_id -__v");

    return res
    .status(200)
    .cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    })
    .cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    })
    .json(
      new apiResponse(
        200,
        userData || "Info is not present in Database",
        "User logged in Successfully",
      ),
    );
});

export { registerUser };
