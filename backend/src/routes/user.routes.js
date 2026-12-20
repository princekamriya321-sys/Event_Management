import { Router } from "express";
import {
    registerUser,
    loginUser,
    refreshAccessToken,
    getCurrentUser,
    logoutUser
} from "../controllers/user.controllers.js";

import verifyJWT from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/refresh-token", refreshAccessToken);
router.get("/current-user", verifyJWT, getCurrentUser);
router.post("/logout",verifyJWT,logoutUser);

export default router;
