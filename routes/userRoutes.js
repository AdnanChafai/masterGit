import express, { Router } from "express";
import { registerUser } from "../controllers/userController.js";


const Router = express.Router();

Router.post("/register", registerUser);

export default Router;
