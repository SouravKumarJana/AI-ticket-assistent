import express from "express";
import {signup, login, logout, getUsers, updateUser} from "../controllers/user.controller.js";
import {authentication} from "../middleware/auth.middleware.js"

const router = express.Router();

router.post("/signup", signup );
router.post("/login", login);
router.post("/logout", logout);
router.post("/update-user", authentication, updateUser);
router.get("/get-users", authentication,getUsers);


export default router;