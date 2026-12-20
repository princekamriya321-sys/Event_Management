
import express from "express";
import cors from "cors";
import eventRouter from "./routes/event.routes.js";
import userRouter from "./routes/user.routes.js";
import errorHandler from "./middlewares/error.middleware.js";
import cookieParser from "cookie-parser";
import registrationRouter from "./routes/registration.routes.js";

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

app.use("/api/v1/events", eventRouter);
app.use("/api/v1/users", userRouter);

app.get("/", (req, res) => {
    res.send("Campus Events Backend is running!");
});
app.use("/api/v1/registrations", registrationRouter);



// Always at the end
app.use(errorHandler);

export default app;
