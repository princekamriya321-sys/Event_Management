import jwt from "jsonwebtoken";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { ACCESS_TOKEN_SECRET } from "../constants.js";
import User from "../models/user.model.js";

const verifyJWT = asyncHandler(async (req, res, next) => {
  const authHeader = req.header("Authorization");

  const token =
    req.cookies?.accessToken ||
    (authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : null);
  if (!token) {
    throw new ApiError(401, "Unauthorized request. Access token is missing.");
  }
  let decodedToken;
  try {
    decodedToken = jwt.verify(token, ACCESS_TOKEN_SECRET);
  } catch (error) {
    throw new ApiError(401, "Invalid or expired access token");
  }
  const user = await User.findById(decodedToken._id).select(
    "-password -refreshToken",
  );

  if (!user) {
    throw new ApiError(401, "Invalid access token");
  }

  req.user = user;
  next();
});

export default verifyJWT;
