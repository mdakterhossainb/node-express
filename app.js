import express, {urlencoded} from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import mongoose, {connect} from "mongoose";
import cookieParser from "cookie-parser";
import {
    MAX_JSON_SIZE,
    REQUEST_TIME,
    REQUEST_NUMBER,
    URL_ENCODE,
    WEB_CACHE,
    DATABASE,
    PORT,
} from "./app/config/config.js";
import router from "./routes/api.js";
const app = express();
//app use default middleware
app.use(cors());
app.use(express.json({limit: MAX_JSON_SIZE}));
app.use(express.urlencoded({extended: URL_ENCODE}));
app.use(helmet());
app.use(cookieParser());
// app use limiter
const limiter = rateLimit({windowMs: REQUEST_NUMBER, REQUEST_TIME});
app.use(limiter);
// cache
app.set("etag", WEB_CACHE);
// DATABASE connect
mongoose
.connect(DATABASE, {autoIndex: true})
.then(() => {
    console.log("mongodb connect");
})
.catch(() => {
    console.log("mongodb disconnected");
});
// routes
app.use("/api/v1", router);
app.listen(PORT, () => {
    console.log(`server started on port ` + PORT);
});
