import express from "express";
const router = express.Router();

import * as UsersController from "../app/controller/UsersController.js";
router.post("/register", UsersController.registerController);
export default router;
