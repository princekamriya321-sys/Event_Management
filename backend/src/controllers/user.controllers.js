import User from "../models/user.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { REFRESH_TOKEN_SECRET } from "../constants.js";


const generateAccessAndRefreshTokens = async (userId) => {
const user = await User.findById(userId);
if (!user) {
  throw new ApiError(404, "User not found");
}
const accessToken = user.generateAccessToken();
const refreshToken = user.generateRefreshToken();

user.refreshToken = await bcrypt.hash(refreshToken, 10);
await user.save({ validateBeforeSave: false });
return { accessToken, refreshToken };
};

const registerUser = asyncHandler(async (req, res) => {
    const { fullName, admissionNumber, email, password, confirmPassword } = req.body;
    if (!fullName || !admissionNumber || !email|| !password || !confirmPassword) {
    throw new ApiError(400, "All fields are required");
     }
     if (password !== confirmPassword) {
    throw new ApiError(400, "Passwords do not match");
}

const normalizedEmail = email.trim().toLowerCase();
const normalizedAdmissionNumber = admissionNumber.trim().toLowerCase();
const existingUser = await User.findOne({
       $or: [
    { email: normalizedEmail },
    { admissionNumber: normalizedAdmissionNumber }
]
});

if(existingUser){
   throw new ApiError(409, "User already exists");
}
const user = await User.create({
    fullName,
   admissionNumber: normalizedAdmissionNumber,
    email: normalizedEmail,
    password
});
const createdUser = user.toObject();
delete createdUser.password;

return res.status(201).json(
    new ApiResponse(201, createdUser, "User registered successfully!")
);
});

const loginUser = asyncHandler(async (req, res) => {
const {email,password} = req.body;
if (!email || !password) {
  throw new ApiError(400, "Email and password are required");
}
const normalizedEmail = email.trim().toLowerCase();

const user = await User.findOne({
    email: normalizedEmail
}).select("+password");
if (!user) {
    throw new ApiError(401, "Invalid email or password");
}

const isPasswordValid = await user.isPasswordCorrect(password);
if (!isPasswordValid) {
  throw new ApiError(401, "Invalid email or password");
}
const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(user._id);
const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/"
};
const loggedInUser = user.toObject();
delete loggedInUser.password;
delete loggedInUser.refreshToken;

return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
        new ApiResponse(200, loggedInUser, "User logged in successfully")
    );
});

const refreshAccessToken = asyncHandler(async (req, res) => {
const incomingRefreshToken = req.cookies?.refreshToken || req.body.refreshToken;
if (!incomingRefreshToken) {
    throw new ApiError(401, "Unauthorized request");
}
let decodedToken;
try {
    decodedToken = jwt.verify(incomingRefreshToken,REFRESH_TOKEN_SECRET);
} catch (error) {
     throw new ApiError(401, "Invalid or expired refresh token");
}
    const user = await User.findById(decodedToken._id);
   if (!user || !user.refreshToken) {
    throw new ApiError(401, "Invalid refresh token");
}
const isRefreshTokenValid = await bcrypt.compare(incomingRefreshToken,user.refreshToken);
if (!isRefreshTokenValid) {
    throw new ApiError(401, "Invalid refresh token");
}
const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(user._id);
const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/"
};
return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
        new ApiResponse(
            200,
            {},
            "Access token refreshed successfully"
        )
    );
});

const getCurrentUser = asyncHandler(async (req, res) => {
    return res.status(200).json(
        new ApiResponse(
            200,
            req.user,
            "User fetched successfully"
        )
    );
});

const logoutUser = asyncHandler(async (req, res) => {
    await User.updateOne(
        { _id: req.user._id },
        { $set: { refreshToken: null } }
    );

   const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/"
};
    return res
        .status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json(
            new ApiResponse(200, {}, "User logged out successfully")
        );
});


export { registerUser,loginUser,refreshAccessToken,getCurrentUser,logoutUser };