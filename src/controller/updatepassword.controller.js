import { asyncHandler } from "../util/asyncHandler.js";
import { apiError } from "../util/apiError.js";
import { User } from "../model/user.model.js";
import { apiResponse } from "../util/apiResponse.js";
import { generateToken } from "../util/generateToken.js";
import { Profile } from "../model/profile.model.js";
import bcrypt from "bcrypt";

const branch = ["pi", "ce", "ec", "cm", "me", "mm", "cs", "ee"];
const course = ["ug", "pg"];
const batch = [2024, 2025];

const verifyRegistrationNo = (registration) => {
  if (registration.length != 11) {
    throw new apiError(409, "Please enter valid Registration Number");
  }
  registration = registration.toLowerCase();
  let year = Number(registration.slice(0, 4));
  let cus = registration.slice(4, 6);
  let brch = registration.slice(6, 8);
  let roll = Number(registration.slice(8, 11));

  if (
    isNaN(roll) ||
    roll > 120 ||
    !branch.includes(brch) ||
    !course.includes(cus) ||
    isNaN(year) ||
    !batch.includes(year)
  ) {
    throw new apiError(409, "Please enter valid Registration Number");
  }
};

const updatepassword = asyncHandler(async (req, res) => {
  const { registration, password } = req.body;

  verifyRegistrationNo(registration);

  if (!registration) {
    throw new apiError(400, "Resgistration is required");
  }

  let user = await User.findOne({ studentID: registration.toUpperCase() });

  if (!user) {
    throw new apiError(404, "User does not exist");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

   user = await User.findOneAndUpdate(
    { studentID: registration.toUpperCase() },
    {
      $set: {
        password: hashedPassword,
      }
    },
    {
      returnDocument: "after",
    },
  );

  const { accessToken, refreshToken } = await generateToken(user._id);

  const userData = await Profile.findOne({
    studentID: registration.toUpperCase(),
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

export { updatepassword };
